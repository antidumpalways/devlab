"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// File: backend/src/routes/stats.ts
const express_1 = __importDefault(require("express"));
const ethers_1 = require("ethers");
const rpcClient_1 = require("../services/rpcClient");
const router = express_1.default.Router();
// ------------------ Helpers ------------------ //
// Format time for X-axis
function formatTime(timestamp) {
    return new Date(timestamp).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
    });
}
// Hitung TPS (gross vs successful)
async function calculateTPS(blocks, provider) {
    if (blocks.length < 2)
        return { grossTPS: 0, userTPS: 0 };
    const totalTransactions = blocks.reduce((sum, block) => sum + (block?.transactions?.length || 0), 0);
    const sortedBlocks = blocks.sort((a, b) => a.timestamp - b.timestamp);
    const timeSpanSeconds = sortedBlocks[sortedBlocks.length - 1].timestamp - sortedBlocks[0].timestamp;
    if (timeSpanSeconds === 0)
        return { grossTPS: 0, userTPS: 0 };
    const grossTPS = totalTransactions / timeSpanSeconds;
    // Successful tx count
    let successfulTransactions = 0;
    for (const block of blocks) {
        for (const txHash of block.transactions) {
            try {
                const receipt = await provider.getTransactionReceipt(txHash);
                if (receipt && receipt.status === 1)
                    successfulTransactions++;
            }
            catch {
                continue;
            }
        }
    }
    const userTPS = successfulTransactions / timeSpanSeconds;
    return { grossTPS, userTPS };
}
// Rata-rata interval antar block (ms)
function calculateAvgBlockInterval(blocks) {
    if (blocks.length < 2)
        return 0;
    let intervals = [];
    for (let i = 0; i < blocks.length - 1; i++) {
        const diff = (blocks[i].timestamp - blocks[i + 1].timestamp) * 1000;
        intervals.push(diff);
    }
    return intervals.reduce((a, b) => a + b, 0) / intervals.length;
}
// Hitung success rate
async function calculateSuccessRate(blocks, provider) {
    let total = 0;
    let success = 0;
    for (const block of blocks) {
        for (const txHash of block.transactions) {
            try {
                const receipt = await provider.getTransactionReceipt(txHash);
                total++;
                if (receipt && receipt.status === 1)
                    success++;
            }
            catch {
                total++;
            }
        }
    }
    return total > 0 ? (success / total) * 100 : 100;
}
// ------------------ Routes ------------------ //
// Live metrics
router.get("/stats", async (_req, res) => {
    try {
        const provider = rpcClient_1.rpcClient.getProvider();
        const blockHeight = await provider.getBlockNumber();
        const gasPriceWei = await rpcClient_1.rpcClient.getGasPrice();
        const gasPrice = parseFloat(ethers_1.ethers.formatUnits(gasPriceWei, "gwei"));
        // TPS dari 200 blok terakhir
        const blockNumbers = Array.from({ length: 200 }, (_, i) => blockHeight - i);
        const blocks = await rpcClient_1.rpcClient.getBlocks(blockNumbers);
        const validBlocks = blocks.filter((b) => b);
        const { grossTPS, userTPS } = await calculateTPS(validBlocks, provider);
        // Interval & success rate dari 50 blok terakhir
        const recentNumbers = Array.from({ length: 50 }, (_, i) => blockHeight - i);
        const recentBlocks = await rpcClient_1.rpcClient.getBlocks(recentNumbers);
        const validRecent = recentBlocks.filter((b) => b);
        const avgInterval = calculateAvgBlockInterval(validRecent);
        const successRate = await calculateSuccessRate(validRecent, provider);
        const metrics = {
            userTPS: Math.floor(userTPS),
            grossTPS: Math.floor(grossTPS),
            avgBlockInterval: Math.round(avgInterval),
            successRate: Math.round(successRate * 100) / 100,
            activeNodes: null, // belum ada RPC method
            blockHeight,
            gasPrice: Math.round(gasPrice * 100) / 100,
        };
        res.json(metrics);
    }
    catch (err) {
        console.error("Error fetching stats:", err);
        res.status(500).json({ error: "Failed to fetch stats" });
    }
});
// History data
router.get("/stats/history", async (_req, res) => {
    try {
        const provider = rpcClient_1.rpcClient.getProvider();
        const blockHeight = await provider.getBlockNumber();
        // TPS: 300 blok terakhir
        const tpsBlocks = await rpcClient_1.rpcClient.getBlocks(Array.from({ length: 300 }, (_, i) => blockHeight - i));
        const validTps = tpsBlocks.filter((b) => b).reverse();
        const tpsHistory = [];
        for (let i = 0; i < validTps.length - 1; i++) {
            const diff = validTps[i + 1].timestamp - validTps[i].timestamp;
            const safeDiff = Math.max(diff, 1);
            const txCount = validTps[i].transactions.length;
            const tps = txCount / safeDiff;
            tpsHistory.push({
                time: formatTime(validTps[i].timestamp * 1000),
                tps: Math.floor(tps),
                timestamp: validTps[i].timestamp * 1000,
            });
        }
        // Success Rate: 50 blok
        const successBlocks = await rpcClient_1.rpcClient.getBlocks(Array.from({ length: 50 }, (_, i) => blockHeight - i * 20));
        const validSuccess = successBlocks.filter((b) => b).reverse();
        const successRateHistory = [];
        for (const block of validSuccess) {
            let total = 0;
            let success = 0;
            for (const txHash of block.transactions) {
                try {
                    const receipt = await provider.getTransactionReceipt(txHash);
                    total++;
                    if (receipt && receipt.status === 1)
                        success++;
                }
                catch {
                    total++;
                }
            }
            const rate = total > 0 ? (success / total) * 100 : 100;
            successRateHistory.push({
                time: formatTime(block.timestamp * 1000),
                success: Math.round(rate * 100) / 100,
                failed: Math.round((100 - rate) * 100) / 100,
                timestamp: block.timestamp * 1000,
            });
        }
        // Latency (Block interval): 300 blok
        const latencyHistory = [];
        for (let i = 0; i < validTps.length - 1; i++) {
            const interval = (validTps[i + 1].timestamp - validTps[i].timestamp) * 1000;
            latencyHistory.push({
                time: formatTime(validTps[i].timestamp * 1000),
                latency: interval,
                timestamp: validTps[i].timestamp * 1000,
            });
        }
        res.json({ tpsHistory, successRateHistory, latencyHistory });
    }
    catch (err) {
        console.error("Error fetching history:", err);
        res.status(500).json({ error: "Failed to fetch history" });
    }
});
exports.default = router;
//# sourceMappingURL=stats.js.map