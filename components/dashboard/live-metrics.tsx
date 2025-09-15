"use client"

import { useEffect, useState } from "react"
import { MetricCard } from "@/components/ui/metric-card"

interface LiveMetrics {
  currentTPS: number
  avgLatency: number
  successRate: number
  activeNodes: number
  blockHeight: number
  gasPrice: number
}

export function LiveMetrics() {
  const [metrics, setMetrics] = useState<LiveMetrics>({
    currentTPS: 0,
    avgLatency: 0,
    successRate: 0,
    activeNodes: 0,
    blockHeight: 0,
    gasPrice: 0,
  })

  useEffect(() => {
    // Generate initial mock data
    const generateMetrics = (): LiveMetrics => ({
      currentTPS: Math.floor(120000 + Math.random() * 80000),
      avgLatency: Math.floor(200 + Math.random() * 300),
      successRate: Math.floor((95 + Math.random() * 4) * 100) / 100,
      activeNodes: Math.floor(150 + Math.random() * 50),
      blockHeight: Math.floor(1000000 + Math.random() * 100000),
      gasPrice: Math.floor((0.1 + Math.random() * 0.5) * 100) / 100,
    })

    setMetrics(generateMetrics())

    // Update metrics every 3 seconds
    const interval = setInterval(() => {
      setMetrics(generateMetrics())
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <MetricCard
        title="Current TPS"
        value={metrics.currentTPS.toLocaleString()}
        subtitle="Transactions per second"
        glowColor="teal"
      />
      <MetricCard
        title="Avg Latency"
        value={`${metrics.avgLatency}ms`}
        subtitle="Sub-second finality"
        glowColor="blue"
      />
      <MetricCard
        title="Success Rate"
        value={`${metrics.successRate}%`}
        subtitle="Transaction success"
        glowColor="teal"
      />
      <MetricCard title="Active Nodes" value={metrics.activeNodes} subtitle="Network validators" glowColor="blue" />
      <MetricCard
        title="Block Height"
        value={metrics.blockHeight.toLocaleString()}
        subtitle="Latest block"
        glowColor="teal"
      />
      <MetricCard title="Gas Price" value={`${metrics.gasPrice} GWEI`} subtitle="Current gas cost" glowColor="blue" />
    </div>
  )
}
