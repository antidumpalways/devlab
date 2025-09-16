export interface LiveMetrics {
  currentTPS: number; // Successful TPS (successful transactions)
  grossTPS: number; // Gross TPS (all transactions)
  avgLatency: number; // Average latency - measures block freshness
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
  latency: number; // Measures block freshness
  timestamp: number;
}

export interface HistoryResponse {
  tpsHistory: TPSData[];
  successRateHistory: SuccessRateData[];
  latencyHistory: LatencyData[];
}
