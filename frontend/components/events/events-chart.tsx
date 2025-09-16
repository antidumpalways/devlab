"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { useEffect, useState } from "react"

interface EventsData {
  time: string
  events: number
  timestamp: number
}

export function EventsChart() {
  const [data, setData] = useState<EventsData[]>([])

  useEffect(() => {
    const generateMockData = () => {
      const now = Date.now()
      const mockData: EventsData[] = []

      for (let i = 29; i >= 0; i--) {
        const timestamp = now - i * 30000 // 30 second intervals
        const events = Math.floor(50 + Math.random() * 200) // 50-250 events per second

        mockData.push({
          time: new Date(timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
          events,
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
        const newTimestamp = lastTimestamp + 30000
        const events = Math.floor(50 + Math.random() * 200)

        newData.push({
          time: new Date(newTimestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          }),
          events,
          timestamp: newTimestamp,
        })

        return newData
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid stroke="#1f2937" strokeDasharray="3 3" />
          <XAxis dataKey="time" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#0b0f19",
              border: "1px solid #2dd4bf",
              color: "#e5e7eb",
              borderRadius: "8px",
              boxShadow: "0 0 20px rgba(45, 212, 191, 0.3)",
            }}
            formatter={(value: number) => [`${value} events/sec`, "Event Rate"]}
            labelStyle={{ color: "#2dd4bf" }}
          />
          <Line type="monotone" dataKey="events" stroke="#2dd4bf" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
