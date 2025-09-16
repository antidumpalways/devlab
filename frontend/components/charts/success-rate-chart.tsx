"use client"

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { useEffect, useState } from "react"
import { apiService, SuccessRateData } from "@/lib/api"

export function SuccessRateChart() {
  const [data, setData] = useState<SuccessRateData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = async () => {
    try {
      const historyData = await apiService.getHistoryData()
      setData(historyData.successRateHistory)
      setError(null)
    } catch (err) {
      console.error('Failed to fetch success rate data:', err)
      setError('Failed to fetch success rate data')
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
          <p className="text-gray-400">Loading success rate data...</p>
        </div>
      </div>
    )
  }

  if (data.length === 0) {
    return (
      <div className="h-80 w-full flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 mb-2">No success rate data available</p>
          <p className="text-gray-500 text-sm">No blocks with transactions found</p>
        </div>
      </div>
    )
  }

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
