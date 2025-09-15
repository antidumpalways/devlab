const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://somnia-backend.railway.app"

export class ApiClient {
  private baseUrl: string

  constructor() {
    this.baseUrl = API_BASE_URL
  }

  private async request<T>(endpoint: string): Promise<T> {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`)
      if (!response.ok) {
        throw new Error(`API request failed: ${response.statusText}`)
      }
      return await response.json()
    } catch (error) {
      console.error(`API Error for ${endpoint}:`, error)
      throw error
    }
  }

  // Dashboard metrics
  async getDashboardMetrics() {
    return this.request("/api/dashboard/metrics")
  }

  // Event stream
  async getEvents(limit = 100) {
    return this.request(`/api/events?limit=${limit}`)
  }

  // Replay timeline
  async getBlockHistory(startBlock: number, endBlock: number) {
    return this.request(`/api/replay/blocks?start=${startBlock}&end=${endBlock}`)
  }

  // Profiler data
  async getProfilerData() {
    return this.request("/api/profiler")
  }

  // Chaos mode
  async startChaosTest() {
    return this.request("/api/chaos/start")
  }

  async getChaosMetrics() {
    return this.request("/api/chaos/metrics")
  }
}

export const apiClient = new ApiClient()
