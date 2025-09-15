"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { useEffect, useState } from "react"

interface TPSData {
  time: string
  tps: number
  timestamp: number
}

export function TPSChart() {
  const [data, setData] = useState<TPSData[]>([])

  useEffect(() => {
    // Generate mock data for demonstration
    const generateMockData = () => {
      const now = Date.now()
      const mockData: TPSData[] = []

      for (let i = 29; i >= 0; i--) {
        const timestamp = now - i * 60000 // 1 minute intervals
        const baseValue = 120000 + Math.random() * 80000 // 120k-200k TPS
        mockData.push({
          time: new Date(timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          tps: Math.floor(baseValue),
          timestamp,
        })
      }
      return mockData
    }

    setData(generateMockData())

    // Update data every 5 seconds
    const interval = setInterval(() => {
      setData((prevData) => {
        const newData = [...prevData.slice(1)]
        const lastTimestamp = prevData[prevData.length - 1]?.timestamp || Date.now()
        const newTimestamp = lastTimestamp + 60000
        const baseValue = 120000 + Math.random() * 80000

        newData.push({
          time: new Date(newTimestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          tps: Math.floor(baseValue),
          timestamp: newTimestamp,
        })

        return newData
      })
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid stroke="#1f2937" strokeDasharray="3 3" />
          <XAxis dataKey="time" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis
            stroke="#9ca3af"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#0b0f19",
              border: "1px solid #2dd4bf",
              color: "#e5e7eb",
              borderRadius: "8px",
              boxShadow: "0 0 20px rgba(45, 212, 191, 0.3)",
            }}
            formatter={(value: number) => [`${value.toLocaleString()} TPS`, "Transactions"]}
            labelStyle={{ color: "#2dd4bf" }}
          />
          <Line
            type="monotone"
            dataKey="tps"
            stroke="#2dd4bf"
            strokeWidth={2}
            dot={false}
            strokeGlow="0 0 10px #2dd4bf"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
