// API service for Somnia DevLab Dashboard
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export interface LiveMetrics {
  currentTPS: number; // User TPS (Successful TPS)
  grossTPS: number; // Gross TPS (all transactions)
  avgLatency: number; // Block Interval (ms)
  successRate: number; // Success Rate (%)
  activeNodes: number | null; // Active Nodes
  blockHeight: number; // Block Height
  gasPrice: number; // Gas Price (GWEI)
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

class ApiService {
  private async fetchWithErrorHandling<T>(url: string): Promise<T> {
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        // Add cache control for real-time data
        cache: 'no-store',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`API Error (${url}):`, error);
      throw error;
    }
  }

  async getLiveMetrics(): Promise<LiveMetrics> {
    return this.fetchWithErrorHandling<LiveMetrics>(`${API_BASE_URL}/stats`);
  }

  async getHistoryData(): Promise<HistoryResponse> {
    return this.fetchWithErrorHandling<HistoryResponse>(`${API_BASE_URL}/stats/history`);
  }

  async getHealth(): Promise<{ status: string; timestamp: string; service: string }> {
    return this.fetchWithErrorHandling(`${API_BASE_URL.replace('/api', '')}/health`);
  }
}

export const apiService = new ApiService();