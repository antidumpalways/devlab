"use client"

import { useEffect, useState } from "react"
import { MetricCard } from "@/components/ui/metric-card"

interface ChaosMetrics {
  systemLoad: number
  errorRate: number
  responseTime: number
  throughputDrop: number
  recoveryTime: number
  failedNodes: number
}

export function ChaosMetrics() {
  const [metrics, setMetrics] = useState<ChaosMetrics>({
    systemLoad: 0,
    errorRate: 0,
    responseTime: 0,
    throughputDrop: 0,
    recoveryTime: 0,
    failedNodes: 0,
  })

  useEffect(() => {
    const generateMetrics = (): ChaosMetrics => ({
      systemLoad: Math.floor(30 + Math.random() * 60), // 30-90%
      errorRate: Math.floor((2 + Math.random() * 8) * 100) / 100, // 2-10%
      responseTime: Math.floor(500 + Math.random() * 1500), // 500-2000ms
      throughputDrop: Math.floor(10 + Math.random() * 40), // 10-50%
      recoveryTime: Math.floor(5 + Math.random() * 25), // 5-30s
      failedNodes: Math.floor(Math.random() * 5), // 0-4 nodes
    })

    setMetrics(generateMetrics())

    const interval = setInterval(() => {
      setMetrics(generateMetrics())
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const getMetricColor = (value: number, thresholds: { low: number; high: number }) => {
    if (value < thresholds.low) return "teal"
    if (value < thresholds.high) return "blue"
    return "teal" // Using teal instead of red to maintain color scheme
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <MetricCard
        title="System Load"
        value={`${metrics.systemLoad}%`}
        subtitle="CPU & Memory usage"
        glowColor={getMetricColor(metrics.systemLoad, { low: 50, high: 80 })}
      />
      <MetricCard
        title="Error Rate"
        value={`${metrics.errorRate}%`}
        subtitle="Failed operations"
        glowColor={getMetricColor(metrics.errorRate, { low: 3, high: 7 })}
      />
      <MetricCard
        title="Response Time"
        value={`${metrics.responseTime}ms`}
        subtitle="Average latency"
        glowColor={getMetricColor(metrics.responseTime, { low: 800, high: 1500 })}
      />
      <MetricCard
        title="Throughput Drop"
        value={`${metrics.throughputDrop}%`}
        subtitle="Performance impact"
        glowColor={getMetricColor(metrics.throughputDrop, { low: 20, high: 35 })}
      />
      <MetricCard
        title="Recovery Time"
        value={`${metrics.recoveryTime}s`}
        subtitle="Time to stabilize"
        glowColor={getMetricColor(metrics.recoveryTime, { low: 15, high: 25 })}
      />
      <MetricCard
        title="Failed Nodes"
        value={metrics.failedNodes}
        subtitle="Unresponsive nodes"
        glowColor={getMetricColor(metrics.failedNodes, { low: 1, high: 3 })}
      />
    </div>
  )
}
