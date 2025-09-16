"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts"
import { useEffect, useState } from "react"

interface ErrorFloodData {
  time: string
  errors: number
  transactions: number
  timestamp: number
}

interface SystemImpactData {
  time: string
  cpu: number
  memory: number
  network: number
  timestamp: number
}

export function ChaosCharts() {
  const [errorFloodData, setErrorFloodData] = useState<ErrorFloodData[]>([])
  const [systemImpactData, setSystemImpactData] = useState<SystemImpactData[]>([])

  useEffect(() => {
    const generateErrorFloodData = () => {
      const now = Date.now()
      const data: ErrorFloodData[] = []

      for (let i = 29; i >= 0; i--) {
        const timestamp = now - i * 30000 // 30 second intervals
        const baseErrors = 10 + Math.random() * 50
        const baseTransactions = 100 + Math.random() * 500

        // Simulate chaos spikes
        const chaosMultiplier = Math.random() > 0.8 ? 2 + Math.random() * 3 : 1

        data.push({
          time: new Date(timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
          errors: Math.floor(baseErrors * chaosMultiplier),
          transactions: Math.floor(baseTransactions * chaosMultiplier),
          timestamp,
        })
      }
      return data
    }

    const generateSystemImpactData = () => {
      const now = Date.now()
      const data: SystemImpactData[] = []

      for (let i = 29; i >= 0; i--) {
        const timestamp = now - i * 30000
        const baseCpu = 30 + Math.random() * 40
        const baseMemory = 40 + Math.random() * 30
        const baseNetwork = 20 + Math.random() * 50

        // Simulate system stress during chaos
        const stressMultiplier = Math.random() > 0.7 ? 1.5 + Math.random() : 1

        data.push({
          time: new Date(timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
          cpu: Math.min(100, Math.floor(baseCpu * stressMultiplier)),
          memory: Math.min(100, Math.floor(baseMemory * stressMultiplier)),
          network: Math.min(100, Math.floor(baseNetwork * stressMultiplier)),
          timestamp,
        })
      }
      return data
    }

    setErrorFloodData(generateErrorFloodData())
    setSystemImpactData(generateSystemImpactData())

    const interval = setInterval(() => {
      setErrorFloodData((prevData) => {
        const newData = [...prevData.slice(1)]
        const lastTimestamp = prevData[prevData.length - 1]?.timestamp || Date.now()
        const newTimestamp = lastTimestamp + 30000
        const baseErrors = 10 + Math.random() * 50
        const baseTransactions = 100 + Math.random() * 500
        const chaosMultiplier = Math.random() > 0.8 ? 2 + Math.random() * 3 : 1

        newData.push({
          time: new Date(newTimestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          }),
          errors: Math.floor(baseErrors * chaosMultiplier),
          transactions: Math.floor(baseTransactions * chaosMultiplier),
          timestamp: newTimestamp,
        })

        return newData
      })

      setSystemImpactData((prevData) => {
        const newData = [...prevData.slice(1)]
        const lastTimestamp = prevData[prevData.length - 1]?.timestamp || Date.now()
        const newTimestamp = lastTimestamp + 30000
        const baseCpu = 30 + Math.random() * 40
        const baseMemory = 40 + Math.random() * 30
        const baseNetwork = 20 + Math.random() * 50
        const stressMultiplier = Math.random() > 0.7 ? 1.5 + Math.random() : 1

        newData.push({
          time: new Date(newTimestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          }),
          cpu: Math.min(100, Math.floor(baseCpu * stressMultiplier)),
          memory: Math.min(100, Math.floor(baseMemory * stressMultiplier)),
          network: Math.min(100, Math.floor(baseNetwork * stressMultiplier)),
          timestamp: newTimestamp,
        })

        return newData
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Error and Transaction Flood Chart */}
      <div className="rounded-xl bg-slate-900/50 border border-red-400/30 p-6 hover:shadow-red-500/30 transition-all duration-300">
        <h3 className="text-xl font-bold text-red-300 mb-4">Error & Transaction Flood</h3>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={errorFloodData}>
              <CartesianGrid stroke="#1f2937" strokeDasharray="3 3" />
              <XAxis dataKey="time" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0b0f19",
                  border: "1px solid #ef4444",
                  color: "#e5e7eb",
                  borderRadius: "8px",
                  boxShadow: "0 0 20px rgba(239, 68, 68, 0.3)",
                }}
                formatter={(value: number, name: string) => [
                  `${value}`,
                  name === "errors" ? "Errors/sec" : "Transactions/sec",
                ]}
                labelStyle={{ color: "#ef4444" }}
              />
              <Line type="monotone" dataKey="errors" stroke="#ef4444" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="transactions" stroke="#f97316" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* System Resource Impact */}
      <div className="rounded-xl bg-slate-900/50 border border-orange-400/30 p-6 hover:shadow-orange-500/30 transition-all duration-300">
        <h3 className="text-xl font-bold text-orange-300 mb-4">System Resource Impact</h3>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={systemImpactData}>
              <CartesianGrid stroke="#1f2937" strokeDasharray="3 3" />
              <XAxis dataKey="time" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis
                stroke="#9ca3af"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                domain={[0, 100]}
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0b0f19",
                  border: "1px solid #f97316",
                  color: "#e5e7eb",
                  borderRadius: "8px",
                  boxShadow: "0 0 20px rgba(249, 115, 22, 0.3)",
                }}
                formatter={(value: number, name: string) => [
                  `${value}%`,
                  name === "cpu" ? "CPU Usage" : name === "memory" ? "Memory Usage" : "Network Usage",
                ]}
                labelStyle={{ color: "#f97316" }}
              />
              <Area type="monotone" dataKey="cpu" stackId="1" stroke="#ef4444" fill="#ef4444" fillOpacity={0.3} />
              <Area type="monotone" dataKey="memory" stackId="1" stroke="#f97316" fill="#f97316" fillOpacity={0.3} />
              <Area type="monotone" dataKey="network" stackId="1" stroke="#eab308" fill="#eab308" fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
