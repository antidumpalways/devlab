"use client"

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { useEffect, useState } from "react"

interface SuccessRateData {
  time: string
  success: number
  failed: number
  timestamp: number
}

export function SuccessRateChart() {
  const [data, setData] = useState<SuccessRateData[]>([])

  useEffect(() => {
    const generateMockData = () => {
      const now = Date.now()
      const mockData: SuccessRateData[] = []

      for (let i = 29; i >= 0; i--) {
        const timestamp = now - i * 60000
        const successRate = 95 + Math.random() * 4 // 95-99% success rate
        const failRate = 100 - successRate

        mockData.push({
          time: new Date(timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          success: Math.floor(successRate * 100) / 100,
          failed: Math.floor(failRate * 100) / 100,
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
        const newTimestamp = lastTimestamp + 60000
        const successRate = 95 + Math.random() * 4
        const failRate = 100 - successRate

        newData.push({
          time: new Date(newTimestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          success: Math.floor(successRate * 100) / 100,
          failed: Math.floor(failRate * 100) / 100,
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
        <AreaChart data={data}>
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
              border: "1px solid #2dd4bf",
              color: "#e5e7eb",
              borderRadius: "8px",
              boxShadow: "0 0 20px rgba(45, 212, 191, 0.3)",
            }}
            formatter={(value: number, name: string) => [
              `${value.toFixed(2)}%`,
              name === "success" ? "Success Rate" : "Failure Rate",
            ]}
            labelStyle={{ color: "#2dd4bf" }}
          />
          <Area type="monotone" dataKey="success" stackId="1" stroke="#2dd4bf" fill="#2dd4bf" fillOpacity={0.3} />
          <Area type="monotone" dataKey="failed" stackId="1" stroke="#ef4444" fill="#ef4444" fillOpacity={0.3} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
