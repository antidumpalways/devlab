"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"
import { useEffect, useState } from "react"

interface GasUsageData {
  function: string
  gasUsed: number
  calls: number
}

interface LatencyData {
  time: string
  avgLatency: number
  p95Latency: number
  timestamp: number
}

export function PerformanceCharts() {
  const [gasData, setGasData] = useState<GasUsageData[]>([])
  const [latencyData, setLatencyData] = useState<LatencyData[]>([])

  useEffect(() => {
    const generateGasData = (): GasUsageData[] => {
      const functions = [
        "transfer()",
        "approve()",
        "swap()",
        "mint()",
        "burn()",
        "deposit()",
        "withdraw()",
        "stake()",
        "unstake()",
        "claim()",
      ]

      return functions.map((func) => ({
        function: func,
        gasUsed: Math.floor(20000 + Math.random() * 80000),
        calls: Math.floor(100 + Math.random() * 1000),
      }))
    }

    const generateLatencyData = (): LatencyData[] => {
      const now = Date.now()
      const data: LatencyData[] = []

      for (let i = 19; i >= 0; i--) {
        const timestamp = now - i * 60000 // 1 minute intervals
        const avgLatency = 120 + Math.random() * 80
        const p95Latency = avgLatency + 50 + Math.random() * 100

        data.push({
          time: new Date(timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          avgLatency: Math.floor(avgLatency),
          p95Latency: Math.floor(p95Latency),
          timestamp,
        })
      }

      return data
    }

    setGasData(generateGasData())
    setLatencyData(generateLatencyData())

    const interval = setInterval(() => {
      setGasData(generateGasData())
      setLatencyData((prevData) => {
        const newData = [...prevData.slice(1)]
        const lastTimestamp = prevData[prevData.length - 1]?.timestamp || Date.now()
        const newTimestamp = lastTimestamp + 60000
        const avgLatency = 120 + Math.random() * 80
        const p95Latency = avgLatency + 50 + Math.random() * 100

        newData.push({
          time: new Date(newTimestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          avgLatency: Math.floor(avgLatency),
          p95Latency: Math.floor(p95Latency),
          timestamp: newTimestamp,
        })

        return newData
      })
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Gas Usage by Function */}
      <div className="rounded-xl bg-slate-900/50 border border-blue-400/30 p-6 hover:shadow-blue-500/30 transition-all duration-300">
        <h3 className="text-xl font-bold text-blue-300 mb-4">Gas Usage by Function</h3>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={gasData} layout="horizontal">
              <CartesianGrid stroke="#1f2937" strokeDasharray="3 3" />
              <XAxis
                type="number"
                stroke="#9ca3af"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
              />
              <YAxis
                type="category"
                dataKey="function"
                stroke="#9ca3af"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                width={80}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0b0f19",
                  border: "1px solid #60a5fa",
                  color: "#e5e7eb",
                  borderRadius: "8px",
                  boxShadow: "0 0 20px rgba(96, 165, 250, 0.3)",
                }}
                formatter={(value: number, name: string) => [
                  name === "gasUsed" ? `${value.toLocaleString()} gas` : `${value} calls`,
                  name === "gasUsed" ? "Gas Used" : "Call Count",
                ]}
                labelStyle={{ color: "#60a5fa" }}
              />
              <Bar dataKey="gasUsed" fill="#60a5fa" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Latency Trends */}
      <div className="rounded-xl bg-slate-900/50 border border-teal-400/30 p-6 hover:shadow-teal-500/30 transition-all duration-300">
        <h3 className="text-xl font-bold text-teal-300 mb-4">Latency Trends</h3>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={latencyData}>
              <CartesianGrid stroke="#1f2937" strokeDasharray="3 3" />
              <XAxis dataKey="time" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis
                stroke="#9ca3af"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}ms`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0b0f19",
                  border: "1px solid #2dd4bf",
                  color: "#e5e7eb",
                  borderRadius: "8px",
                  boxShadow: "0 0 20px rgba(45, 212, 191, 0.3)",
                }}
                formatter={(value: number, name: string) => [
                  `${value}ms`,
                  name === "avgLatency" ? "Average Latency" : "95th Percentile",
                ]}
                labelStyle={{ color: "#2dd4bf" }}
              />
              <Line type="monotone" dataKey="avgLatency" stroke="#2dd4bf" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="p95Latency" stroke="#60a5fa" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
