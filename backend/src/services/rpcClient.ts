import { ethers } from 'ethers';

export class RPCClient {
  private provider: ethers.JsonRpcProvider;
  private readonly chainId = 50312;
  private readonly rpcUrl = 'https://dream-rpc.somnia.network/';

  constructor() {
    this.provider = new ethers.JsonRpcProvider(this.rpcUrl);
  }

  async initialize(): Promise<void> {
    try {
      const network = await this.provider.getNetwork();
      
      if (network.chainId !== BigInt(this.chainId)) {
        throw new Error(`Expected chainId ${this.chainId}, got ${network.chainId}`);
      }
      
      console.log(`✅ Connected to Somnia Testnet (Chain ID: ${this.chainId})`);
      console.log(`🌐 RPC URL: ${this.rpcUrl}`);
    } catch (error) {
      console.error('❌ Failed to connect to Somnia Testnet:', error);
      throw error;
    }
  }

  getProvider(): ethers.JsonRpcProvider {
    return this.provider;
  }

  async getBlockNumber(): Promise<number> {
    return await this.provider.getBlockNumber();
  }

  async getGasPrice(): Promise<bigint> {
    const feeData = await this.provider.getFeeData();
    return feeData.gasPrice || BigInt(0);
  }

  async getBlock(blockNumber: number): Promise<ethers.Block | null> {
    return await this.provider.getBlock(blockNumber);
  }

  async getBlocks(blockNumbers: number[]): Promise<(ethers.Block | null)[]> {
    return await Promise.all(
      blockNumbers.map(blockNumber => this.getBlock(blockNumber))
    );
  }
}

// Singleton instance
export const rpcClient = new RPCClient();
