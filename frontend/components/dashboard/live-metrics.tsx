"use client"

import { useEffect, useState } from "react"
import { MetricCard } from "@/components/ui/metric-card"
import { apiService, LiveMetrics } from "@/lib/api"

export function LiveMetrics() {
  const [metrics, setMetrics] = useState<LiveMetrics>({
    currentTPS: 0,
    grossTPS: 0,
    avgLatency: 0,
    successRate: 0,
    activeNodes: null,
    blockHeight: 0,
    gasPrice: 0,
  })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchMetrics = async () => {
    try {
      const data = await apiService.getLiveMetrics()
      setMetrics(data)
      setError(null)
    } catch (err) {
      console.error('Failed to fetch live metrics:', err)
      setError('Failed to fetch live metrics')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    // Fetch initial data
    fetchMetrics()

    // Update metrics every 3 seconds
    const interval = setInterval(fetchMetrics, 3000)

    return () => clearInterval(interval)
  }, [])

  if (error) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="col-span-full rounded-xl bg-red-900/50 border border-red-400/30 p-6">
          <div className="text-center">
            <p className="text-red-400 mb-4">Failed to load metrics</p>
            <button 
              onClick={fetchMetrics}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="rounded-xl bg-slate-900/50 border border-teal-400/30 p-6">
            <div className="animate-pulse">
              <div className="h-4 bg-gray-700 rounded mb-2"></div>
              <div className="h-8 bg-gray-700 rounded mb-2"></div>
              <div className="h-3 bg-gray-700 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <MetricCard
        title="User TPS"
        value={metrics.currentTPS.toLocaleString()}
        subtitle="Rata-rata transaksi per detik yang berhasil dieksekusi"
        glowColor="teal"
      />
      <MetricCard
        title="Gross TPS"
        value={metrics.grossTPS.toLocaleString()}
        subtitle="Total transaksi per detik (termasuk yang gagal)"
        glowColor="blue"
      />
      <MetricCard
        title="Block Interval"
        value={`${metrics.avgLatency}ms`}
        subtitle="Rata-rata waktu antar block"
        glowColor="teal"
      />
      <MetricCard
        title="Success Rate"
        value={`${metrics.successRate}%`}
        subtitle="Persentase transaksi sukses vs total transaksi"
        glowColor="blue"
      />
      <MetricCard
        title="Block Height"
        value={metrics.blockHeight.toLocaleString()}
        subtitle="Nomor block terbaru"
        glowColor="teal"
      />
      <MetricCard 
        title="Gas Price" 
        value={`${metrics.gasPrice} GWEI`} 
        subtitle="Harga gas saat ini" 
        glowColor="blue" 
      />
    </div>
  )
}
