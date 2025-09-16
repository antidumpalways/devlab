import express from 'express';
import { ethers } from 'ethers';
import { rpcClient } from '../services/rpcClient';

const router = express.Router();

// ------------------ Helpers ------------------ //

// Format untuk TPS (HH:MM:SS untuk variasi lebih baik)
function formatTime(timestamp: number): string {
  return new Date(timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

// Hitung TPS (gross vs successful)
async function calculateTPS(
  blocks: any[],
  provider: ethers.JsonRpcProvider
): Promise<{ grossTPS: number; successfulTPS: number }> {
  if (blocks.length < 2) return { grossTPS: 0, successfulTPS: 0 };

  const totalTransactions = blocks.reduce(
    (sum, block) => sum + (block?.transactions?.length || 0),
    0
  );

  const sortedBlocks = blocks.sort((a, b) => a!.timestamp - b!.timestamp);
  const timeSpanSeconds =
    sortedBlocks[sortedBlocks.length - 1]!.timestamp - sortedBlocks[0]!.timestamp;

  if (timeSpanSeconds <= 0) return { grossTPS: 0, successfulTPS: 0 };

  const grossTPS = totalTransactions / timeSpanSeconds;

  // Successful TPS pakai receipts
  let successfulTransactions = 0;
  for (const block of blocks) {
    if (block && block.transactions) {
      for (const txHash of block.transactions) {
        try {
          const receipt = await provider.getTransactionReceipt(txHash);
          if (receipt && receipt.status === 1) {
            successfulTransactions++;
          }
        } catch {
          continue; // skip jika error
        }
      }
    }
  }

  const successfulTPS = successfulTransactions / timeSpanSeconds;

  return { grossTPS, successfulTPS };
}

// Rata-rata latency (pakai blockAge ms)
function calculateAvgLatency(blocks: any[]): number {
  const validBlocks = blocks.filter((block) => block && block.timestamp);
  if (validBlocks.length === 0) return 0;

  const now = Math.floor(Date.now() / 1000);
  const blockAges = validBlocks.map((block) => (now - block!.timestamp) * 1000);
  return blockAges.reduce((sum, age) => sum + age, 0) / blockAges.length;
}

// Hitung success rate
async function calculateSuccessRate(
  blocks: any[],
  provider: ethers.JsonRpcProvider
): Promise<number> {
  const validBlocks = blocks.filter((block) => block && block.transactions);
  if (validBlocks.length === 0) return 100;

  let totalTransactions = 0;
  let successfulTransactions = 0;

  for (const block of validBlocks) {
    for (const txHash of block!.transactions) {
      try {
        const receipt = await provider.getTransactionReceipt(txHash);
        totalTransactions++;
        if (receipt && receipt.status === 1) {
          successfulTransactions++;
        }
      } catch {
        totalTransactions++;
      }
    }
  }

  return totalTransactions > 0
    ? (successfulTransactions / totalTransactions) * 100
    : 100;
}

// ------------------ Routes ------------------ //

// Live metrics
router.get('/stats', async (_req, res) => {
  try {
    const provider = rpcClient.getProvider();

    const blockHeight = await provider.getBlockNumber();
    const gasPriceWei = await rpcClient.getGasPrice();
    const gasPrice = parseFloat(ethers.formatUnits(gasPriceWei, 'gwei'));

    // TPS dari 50 blok terakhir
    const blockNumbers = Array.from({ length: 50 }, (_, i) => blockHeight - i);
    const blocks = await rpcClient.getBlocks(blockNumbers);
    const validBlocks = blocks.filter((block) => block !== null);
    const { grossTPS, successfulTPS } = await calculateTPS(validBlocks, provider);

    // Latency & success rate dari 20 blok terakhir
    const recentBlockNumbers = Array.from({ length: 20 }, (_, i) => blockHeight - i);
    const recentBlocks = await rpcClient.getBlocks(recentBlockNumbers);
    const validRecentBlocks = recentBlocks.filter((block) => block !== null);

    const avgLatency = calculateAvgLatency(validRecentBlocks);
    const successRate = await calculateSuccessRate(validRecentBlocks, provider);

    const activeNodes = null; // belum ada RPC untuk ini

    const metrics = {
      currentTPS: Math.floor(successfulTPS),
      grossTPS: Math.floor(grossTPS),
      avgLatency: Math.floor(avgLatency),
      successRate: Math.round(successRate * 100) / 100,
      activeNodes,
      blockHeight,
      gasPrice: Math.round(gasPrice * 100) / 100,
    };

    res.json(metrics);
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({
      error: 'Failed to fetch blockchain metrics',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// Chart data
router.get('/stats/history', async (_req, res) => {
  try {
    const provider = rpcClient.getProvider();
    const currentBlockHeight = await provider.getBlockNumber();

    // TPS: sample 20 blocks dengan interval lebih besar untuk variasi waktu
    const tpsBlockNumbers = Array.from({ length: 20 }, (_, i) => currentBlockHeight - (i * 10));
    const tpsBlocks = await rpcClient.getBlocks(tpsBlockNumbers);
    const validTps = tpsBlocks.filter((block) => block !== null).reverse();

    // TPS history
    const tpsHistory: Array<{ time: string; tps: number; timestamp: number }> = [];
    for (let i = 0; i < validTps.length - 1; i++) {
      const b1 = validTps[i]!;
      const b2 = validTps[i + 1]!;
      const diff = b2.timestamp - b1.timestamp;
      if (diff > 0) {
        const txCount = b1.transactions.length;
        const blockTPS = txCount / diff;
        tpsHistory.push({
          time: formatTime(b1.timestamp * 1000),
          tps: Math.floor(blockTPS),
          timestamp: b1.timestamp * 1000,
        });
      }
    }

    // Success Rate history
    const successRateHistory: Array<{
      time: string;
      success: number;
      failed: number;
      timestamp: number;
    }> = [];
    // Success Rate: sample setiap 2 blok untuk variasi waktu
    for (let i = 0; i < validTps.length; i += 2) {
      const block = validTps[i];
      if (!block) continue;
      
      let totalTx = 0;
      let successTx = 0;
      for (const txHash of block.transactions) {
        try {
          const receipt = await provider.getTransactionReceipt(txHash);
          totalTx++;
          if (receipt && receipt.status === 1) successTx++;
        } catch {
          totalTx++;
        }
      }
      if (totalTx > 0) {
        const successRate = (successTx / totalTx) * 100;
        successRateHistory.push({
          time: formatTime(block.timestamp * 1000),
          success: Math.round(successRate * 100) / 100,
          failed: Math.round((100 - successRate) * 100) / 100,
          timestamp: block.timestamp * 1000,
        });
      }
    }

    // Latency history: sample setiap 3 blok untuk variasi waktu
    const latencyHistory: Array<{ time: string; latency: number; timestamp: number }> = [];
    for (let i = 0; i < validTps.length - 1; i += 3) {
      const b1 = validTps[i];
      const b2 = validTps[i + 1];
      if (!b1 || !b2) continue;
      
      const blockInterval = (b2.timestamp - b1.timestamp) * 1000;
      latencyHistory.push({
        time: formatTime(b1.timestamp * 1000),
        latency: Math.max(blockInterval, 100), // minimal 100ms
        timestamp: b1.timestamp * 1000,
      });
    }

    res.json({
      tpsHistory,
      successRateHistory,
      latencyHistory,
    });
  } catch (error) {
    console.error('Error fetching history:', error);
    res.status(500).json({
      error: 'Failed to fetch chart data',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

export default router;
