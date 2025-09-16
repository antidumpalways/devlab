"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rpcClient = exports.RPCClient = void 0;
const ethers_1 = require("ethers");
class RPCClient {
    constructor() {
        this.chainId = 50312;
        this.rpcUrl = 'https://dream-rpc.somnia.network/';
        this.provider = new ethers_1.ethers.JsonRpcProvider(this.rpcUrl);
    }
    async initialize() {
        try {
            const network = await this.provider.getNetwork();
            if (network.chainId !== BigInt(this.chainId)) {
                throw new Error(`Expected chainId ${this.chainId}, got ${network.chainId}`);
            }
            console.log(`✅ Connected to Somnia Testnet (Chain ID: ${this.chainId})`);
            console.log(`🌐 RPC URL: ${this.rpcUrl}`);
        }
        catch (error) {
            console.error('❌ Failed to connect to Somnia Testnet:', error);
            throw error;
        }
    }
    getProvider() {
        return this.provider;
    }
    async getBlockNumber() {
        return await this.provider.getBlockNumber();
    }
    async getGasPrice() {
        const feeData = await this.provider.getFeeData();
        return feeData.gasPrice || BigInt(0);
    }
    async getBlock(blockNumber) {
        return await this.provider.getBlock(blockNumber);
    }
    async getBlocks(blockNumbers) {
        return await Promise.all(blockNumbers.map(blockNumber => this.getBlock(blockNumber)));
    }
}
exports.RPCClient = RPCClient;
// Singleton instance
exports.rpcClient = new RPCClient();
//# sourceMappingURL=rpcClient.js.map