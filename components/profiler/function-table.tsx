"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowUpDown, TrendingUp, TrendingDown, AlertTriangle } from "lucide-react"

interface FunctionData {
  name: string
  contract: string
  gasUsed: number
  avgLatency: number
  callCount: number
  errorRate: number
  lastCalled: Date
  trend: "up" | "down" | "stable"
  isHotspot: boolean
}

type SortField = "gasUsed" | "avgLatency" | "callCount" | "errorRate"

export function FunctionTable() {
  const [functions, setFunctions] = useState<FunctionData[]>([])
  const [sortField, setSortField] = useState<SortField>("gasUsed")
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc")

  useEffect(() => {
    const generateFunctions = (): FunctionData[] => {
      const functionNames = [
        "transfer",
        "approve",
        "transferFrom",
        "swap",
        "addLiquidity",
        "removeLiquidity",
        "mint",
        "burn",
        "deposit",
        "withdraw",
        "stake",
        "unstake",
        "claim",
        "compound",
        "harvest",
        "vote",
        "delegate",
        "execute",
        "multicall",
        "batchTransfer",
      ]

      const contracts = [
        "TokenContract",
        "SwapRouter",
        "LiquidityPool",
        "StakingRewards",
        "Governance",
        "Treasury",
        "NFTMarketplace",
        "Bridge",
      ]

      return functionNames.map((name) => {
        const gasUsed = Math.floor(20000 + Math.random() * 100000)
        const avgLatency = Math.floor(50 + Math.random() * 300)
        const callCount = Math.floor(10 + Math.random() * 5000)
        const errorRate = Math.random() * 5
        const trends = ["up", "down", "stable"] as const
        const trend = trends[Math.floor(Math.random() * trends.length)]

        return {
          name: `${name}()`,
          contract: contracts[Math.floor(Math.random() * contracts.length)],
          gasUsed,
          avgLatency,
          callCount,
          errorRate: Math.floor(errorRate * 100) / 100,
          lastCalled: new Date(Date.now() - Math.random() * 3600000), // Within last hour
          trend,
          isHotspot: gasUsed > 80000 || callCount > 3000,
        }
      })
    }

    setFunctions(generateFunctions())

    const interval = setInterval(() => {
      setFunctions(generateFunctions())
    }, 8000)

    return () => clearInterval(interval)
  }, [])

  const sortedFunctions = [...functions].sort((a, b) => {
    const aValue = a[sortField]
    const bValue = b[sortField]
    const multiplier = sortDirection === "asc" ? 1 : -1
    return (aValue - bValue) * multiplier
  })

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("desc")
    }
  }

  const formatAddress = (address: string) => `${address.slice(0, 6)}...${address.slice(-4)}`

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-3 w-3 text-green-400" />
      case "down":
        return <TrendingDown className="h-3 w-3 text-red-400" />
      default:
        return <div className="h-3 w-3 bg-gray-400 rounded-full" />
    }
  }

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "up":
        return "text-green-300"
      case "down":
        return "text-red-300"
      default:
        return "text-gray-300"
    }
  }

  const SortButton = ({ field, children }: { field: SortField; children: React.ReactNode }) => (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => handleSort(field)}
      className="h-auto p-1 text-gray-300 hover:text-teal-300"
    >
      <div className="flex items-center space-x-1">
        <span>{children}</span>
        <ArrowUpDown className="h-3 w-3" />
      </div>
    </Button>
  )

  return (
    <Tabs defaultValue="all" className="w-full">
      <TabsList className="grid w-full grid-cols-3 bg-slate-800/50 mb-6">
        <TabsTrigger value="all" className="data-[state=active]:bg-teal-500/20 data-[state=active]:text-teal-300">
          All Functions
        </TabsTrigger>
        <TabsTrigger value="hotspots" className="data-[state=active]:bg-red-500/20 data-[state=active]:text-red-300">
          Hotspots
        </TabsTrigger>
        <TabsTrigger
          value="errors"
          className="data-[state=active]:bg-yellow-500/20 data-[state=active]:text-yellow-300"
        >
          High Error Rate
        </TabsTrigger>
      </TabsList>

      <TabsContent value="all">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-300">
            <thead className="bg-slate-900/70 text-teal-300 uppercase text-xs">
              <tr>
                <th className="px-4 py-3">Function</th>
                <th className="px-4 py-3">Contract</th>
                <th className="px-4 py-3">
                  <SortButton field="gasUsed">Gas Used</SortButton>
                </th>
                <th className="px-4 py-3">
                  <SortButton field="avgLatency">Latency</SortButton>
                </th>
                <th className="px-4 py-3">
                  <SortButton field="callCount">Calls</SortButton>
                </th>
                <th className="px-4 py-3">
                  <SortButton field="errorRate">Error Rate</SortButton>
                </th>
                <th className="px-4 py-3">Trend</th>
                <th className="px-4 py-3">Last Called</th>
              </tr>
            </thead>
            <tbody>
              {sortedFunctions.map((func, index) => (
                <tr
                  key={`${func.name}-${index}`}
                  className="bg-slate-800/30 hover:bg-slate-700/50 transition-colors border-b border-slate-700/30"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center space-x-2">
                      <code className="text-teal-300 font-mono">{func.name}</code>
                      {func.isHotspot && (
                        <Badge className="bg-red-500/20 text-red-300 border-red-400/30 text-xs">
                          <AlertTriangle className="h-3 w-3 mr-1" />
                          Hotspot
                        </Badge>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <code className="text-blue-300 text-xs">{func.contract}</code>
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-mono text-purple-300">{func.gasUsed.toLocaleString()}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-mono text-orange-300">{func.avgLatency}ms</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-mono text-cyan-300">{func.callCount.toLocaleString()}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`font-mono ${func.errorRate > 2 ? "text-red-300" : func.errorRate > 1 ? "text-yellow-300" : "text-green-300"}`}
                    >
                      {func.errorRate}%
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center space-x-1">
                      {getTrendIcon(func.trend)}
                      <span className={`text-xs ${getTrendColor(func.trend)}`}>{func.trend}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs text-gray-400">{func.lastCalled.toLocaleTimeString()}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </TabsContent>

      <TabsContent value="hotspots">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-300">
            <thead className="bg-slate-900/70 text-red-300 uppercase text-xs">
              <tr>
                <th className="px-4 py-3">Function</th>
                <th className="px-4 py-3">Contract</th>
                <th className="px-4 py-3">Gas Used</th>
                <th className="px-4 py-3">Calls</th>
                <th className="px-4 py-3">Impact</th>
              </tr>
            </thead>
            <tbody>
              {sortedFunctions
                .filter((func) => func.isHotspot)
                .map((func, index) => (
                  <tr
                    key={`hotspot-${func.name}-${index}`}
                    className="bg-red-900/20 hover:bg-red-800/30 transition-colors border-b border-red-700/30"
                  >
                    <td className="px-4 py-3">
                      <code className="text-red-300 font-mono">{func.name}</code>
                    </td>
                    <td className="px-4 py-3">
                      <code className="text-blue-300 text-xs">{func.contract}</code>
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-red-300">{func.gasUsed.toLocaleString()}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-red-300">{func.callCount.toLocaleString()}</span>
                    </td>
                    <td className="px-4 py-3">
                      <Badge className="bg-red-500/30 text-red-300 border-red-400/50">High</Badge>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </TabsContent>

      <TabsContent value="errors">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-300">
            <thead className="bg-slate-900/70 text-yellow-300 uppercase text-xs">
              <tr>
                <th className="px-4 py-3">Function</th>
                <th className="px-4 py-3">Contract</th>
                <th className="px-4 py-3">Error Rate</th>
                <th className="px-4 py-3">Total Calls</th>
                <th className="px-4 py-3">Failed Calls</th>
              </tr>
            </thead>
            <tbody>
              {sortedFunctions
                .filter((func) => func.errorRate > 1)
                .map((func, index) => (
                  <tr
                    key={`error-${func.name}-${index}`}
                    className="bg-yellow-900/20 hover:bg-yellow-800/30 transition-colors border-b border-yellow-700/30"
                  >
                    <td className="px-4 py-3">
                      <code className="text-yellow-300 font-mono">{func.name}</code>
                    </td>
                    <td className="px-4 py-3">
                      <code className="text-blue-300 text-xs">{func.contract}</code>
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-red-300">{func.errorRate}%</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-gray-300">{func.callCount.toLocaleString()}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-red-300">
                        {Math.floor((func.callCount * func.errorRate) / 100).toLocaleString()}
                      </span>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </TabsContent>
    </Tabs>
  )
}
