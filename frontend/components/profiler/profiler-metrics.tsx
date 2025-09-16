"use client"

import { useEffect, useState } from "react"
import { MetricCard } from "@/components/ui/metric-card"

interface ProfilerMetrics {
  totalFunctions: number
  avgGasUsage: number
  avgLatency: number
  totalCalls: number
  errorRate: number
  hotspotFunctions: number
}

export function ProfilerMetrics() {
  const [metrics, setMetrics] = useState<ProfilerMetrics>({
    totalFunctions: 0,
    avgGasUsage: 0,
    avgLatency: 0,
    totalCalls: 0,
    errorRate: 0,
    hotspotFunctions: 0,
  })

  useEffect(() => {
    const generateMetrics = (): ProfilerMetrics => ({
      totalFunctions: Math.floor(150 + Math.random() * 100),
      avgGasUsage: Math.floor(45000 + Math.random() * 20000),
      avgLatency: Math.floor(120 + Math.random() * 80),
      totalCalls: Math.floor(50000 + Math.random() * 30000),
      errorRate: Math.floor((0.5 + Math.random() * 2) * 100) / 100,
      hotspotFunctions: Math.floor(8 + Math.random() * 12),
    })

    setMetrics(generateMetrics())

    const interval = setInterval(() => {
      setMetrics(generateMetrics())
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <MetricCard
        title="Total Functions"
        value={metrics.totalFunctions}
        subtitle="Analyzed functions"
        glowColor="teal"
      />
      <MetricCard
        title="Avg Gas Usage"
        value={metrics.avgGasUsage.toLocaleString()}
        subtitle="Gas per function call"
        glowColor="blue"
      />
      <MetricCard
        title="Avg Latency"
        value={`${metrics.avgLatency}ms`}
        subtitle="Function execution time"
        glowColor="teal"
      />
      <MetricCard
        title="Total Calls"
        value={metrics.totalCalls.toLocaleString()}
        subtitle="Function invocations"
        glowColor="blue"
      />
      <MetricCard
        title="Error Rate"
        value={`${metrics.errorRate}%`}
        subtitle="Failed function calls"
        glowColor="teal"
      />
      <MetricCard
        title="Hotspot Functions"
        value={metrics.hotspotFunctions}
        subtitle="High-usage functions"
        glowColor="blue"
      />
    </div>
  )
}
