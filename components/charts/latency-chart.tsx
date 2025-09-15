"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { useEffect, useState } from "react"

interface LatencyData {
  time: string
  latency: number
  timestamp: number
}

export function LatencyChart() {
  const [data, setData] = useState<LatencyData[]>([])

  useEffect(() => {
    const generateMockData = () => {
      const now = Date.now()
      const mockData: LatencyData[] = []

      for (let i = 14; i >= 0; i--) {
        const timestamp = now - i * 120000 // 2 minute intervals
        const latency = 200 + Math.random() * 300 // 200-500ms latency

        mockData.push({
          time: new Date(timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          latency: Math.floor(latency),
          timestamp,
        })
      }
      return mockData
    }

    setData(generateMockData())

    const interval = setInterval(() => {
      setData((prevData) => {
        const newData = [...prevData.slice(1)]
        const lastTimestamp = prevData[prevData.length - 1]?.timestamp || Date.now()
        const newTimestamp = lastTimestamp + 120000
        const latency = 200 + Math.random() * 300

        newData.push({
          time: new Date(newTimestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          latency: Math.floor(latency),
          timestamp: newTimestamp,
        })

        return newData
      })
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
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
              border: "1px solid #60a5fa",
              color: "#e5e7eb",
              borderRadius: "8px",
              boxShadow: "0 0 20px rgba(96, 165, 250, 0.3)",
            }}
            formatter={(value: number) => [`${value}ms`, "Latency"]}
            labelStyle={{ color: "#60a5fa" }}
          />
          <Bar dataKey="latency" fill="#60a5fa" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
