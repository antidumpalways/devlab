"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { useEffect, useState } from "react"
import { apiService, LatencyData } from "@/lib/api"

export function LatencyChart() {
  const [data, setData] = useState<LatencyData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = async () => {
    try {
      const historyData = await apiService.getHistoryData()
      setData(historyData.latencyHistory)
      setError(null)
    } catch (err) {
      console.error('Failed to fetch block age data:', err)
      setError('Failed to fetch latency data')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    // Fetch initial data
    fetchData()

    // Update data every 5 seconds
    const interval = setInterval(fetchData, 5000)

    return () => clearInterval(interval)
  }, [])

  if (error) {
    return (
      <div className="h-80 w-full flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 mb-4">{error}</p>
          <button 
            onClick={fetchData}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="h-80 w-full flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading latency data...</p>
        </div>
      </div>
    )
  }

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
            formatter={(value: number) => [`${value}ms`, "Block Age"]}
            labelStyle={{ color: "#60a5fa" }}
          />
          <Bar dataKey="latency" fill="#60a5fa" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
