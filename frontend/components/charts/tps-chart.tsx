"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { useEffect, useState } from "react"
import { apiService, TPSData } from "@/lib/api"

export function TPSChart() {
  const [data, setData] = useState<TPSData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = async () => {
    try {
      const historyData = await apiService.getHistoryData()
      setData(historyData.tpsHistory)
      setError(null)
    } catch (err) {
      console.error('Failed to fetch TPS data:', err)
      setError('Failed to fetch TPS data')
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
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-400 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading TPS data...</p>
        </div>
      </div>
    )
  }

  if (data.length === 0) {
    return (
      <div className="h-80 w-full flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 mb-2">No TPS data available</p>
          <p className="text-gray-500 text-sm">Blocks have same timestamp (timeDiff = 0)</p>
        </div>
      </div>
    )
  }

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
            tickFormatter={(value) => `${value} TPS`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#0b0f19",
              border: "1px solid #2dd4bf",
              color: "#e5e7eb",
              borderRadius: "8px",
              boxShadow: "0 0 20px rgba(45, 212, 191, 0.3)",
            }}
            formatter={(value: number) => [`${value.toLocaleString()} TPS`, "Successful TPS"]}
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
