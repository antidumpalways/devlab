import { ethers } from 'ethers';
export declare class RPCClient {
    private provider;
    private readonly chainId;
    private readonly rpcUrl;
    constructor();
    initialize(): Promise<void>;
    getProvider(): ethers.JsonRpcProvider;
    getBlockNumber(): Promise<number>;
    getGasPrice(): Promise<bigint>;
    getBlock(blockNumber: number): Promise<ethers.Block | null>;
    getBlocks(blockNumbers: number[]): Promise<(ethers.Block | null)[]>;
}
export declare const rpcClient: RPCClient;
//# sourceMappingURL=rpcClient.d.ts.map