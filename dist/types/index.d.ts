export interface LiveMetrics {
    currentTPS: number;
    grossTPS: number;
    avgLatency: number;
    successRate: number;
    activeNodes: number | null;
    blockHeight: number;
    gasPrice: number;
}
export interface TPSData {
    time: string;
    tps: number;
    timestamp: number;
}
export interface SuccessRateData {
    time: string;
    success: number;
    failed: number;
    timestamp: number;
}
export interface LatencyData {
    time: string;
    latency: number;
    timestamp: number;
}
export interface HistoryResponse {
    tpsHistory: TPSData[];
    successRateHistory: SuccessRateData[];
    latencyHistory: LatencyData[];
}
//# sourceMappingURL=index.d.ts.map