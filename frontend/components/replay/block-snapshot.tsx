"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface Transaction {
  hash: string
  from: string
  to: string
  value: string
  gasUsed: number
  status: "success" | "failed"
}

interface BlockData {
  number: number
  hash: string
  parentHash: string
  miner: string
  timestamp: Date
  gasLimit: number
  gasUsed: number
  transactions: Transaction[]
  stateRoot: string
  difficulty: number
}

export function BlockSnapshot() {
  const [blockData, setBlockData] = useState<BlockData | null>(null)

  useEffect(() => {
    // Generate mock block data
    const generateBlockData = (): BlockData => {
      const txCount = Math.floor(50 + Math.random() * 200)
      const transactions: Transaction[] = []

      for (let i = 0; i < Math.min(txCount, 10); i++) {
        // Show only first 10 transactions
        transactions.push({
          hash: `0x${Math.random().toString(16).substr(2, 64)}`,
          from: `0x${Math.random().toString(16).substr(2, 40)}`,
          to: `0x${Math.random().toString(16).substr(2, 40)}`,
          value: (Math.random() * 10).toFixed(4),
          gasUsed: Math.floor(21000 + Math.random() * 100000),
          status: Math.random() > 0.05 ? "success" : "failed",
        })
      }

      return {
        number: Math.floor(1000000 + Math.random() * 1000),
        hash: `0x${Math.random().toString(16).substr(2, 64)}`,
        parentHash: `0x${Math.random().toString(16).substr(2, 64)}`,
        miner: `0x${Math.random().toString(16).substr(2, 40)}`,
        timestamp: new Date(),
        gasLimit: 30000000,
        gasUsed: Math.floor(8000000 + Math.random() * 4000000),
        transactions,
        stateRoot: `0x${Math.random().toString(16).substr(2, 64)}`,
        difficulty: Math.floor(1000000 + Math.random() * 500000),
      }
    }

    setBlockData(generateBlockData())

    // Update block data every 5 seconds to simulate timeline changes
    const interval = setInterval(() => {
      setBlockData(generateBlockData())
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  if (!blockData) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse text-teal-300">Loading block data...</div>
      </div>
    )
  }

  const formatAddress = (address: string) => `${address.slice(0, 6)}...${address.slice(-4)}`
  const formatHash = (hash: string) => `${hash.slice(0, 10)}...${hash.slice(-8)}`

  return (
    <div className="space-y-4">
      {/* Block Header */}
      <div className="grid grid-cols-2 gap-4 p-4 bg-slate-800/30 rounded-lg border border-slate-700/50">
        <div>
          <p className="text-sm text-gray-400">Block Number</p>
          <p className="text-lg font-mono font-bold text-blue-300">{blockData.number.toLocaleString()}</p>
        </div>
        <div>
          <p className="text-sm text-gray-400">Timestamp</p>
          <p className="text-sm font-mono text-gray-300">{blockData.timestamp.toLocaleString()}</p>
        </div>
        <div>
          <p className="text-sm text-gray-400">Gas Used / Limit</p>
          <p className="text-sm font-mono text-gray-300">
            {(blockData.gasUsed / 1000000).toFixed(1)}M / {(blockData.gasLimit / 1000000).toFixed(0)}M
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-400">Transactions</p>
          <p className="text-lg font-mono font-bold text-purple-300">{blockData.transactions.length}+</p>
        </div>
      </div>

      {/* Block Details Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-slate-800/50">
          <TabsTrigger
            value="overview"
            className="data-[state=active]:bg-teal-500/20 data-[state=active]:text-teal-300"
          >
            Overview
          </TabsTrigger>
          <TabsTrigger
            value="transactions"
            className="data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-300"
          >
            Transactions
          </TabsTrigger>
          <TabsTrigger
            value="technical"
            className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-300"
          >
            Technical
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-3">
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">Block Hash:</span>
              <code className="text-xs font-mono text-teal-300 bg-slate-900/50 px-2 py-1 rounded">
                {formatHash(blockData.hash)}
              </code>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">Parent Hash:</span>
              <code className="text-xs font-mono text-gray-300 bg-slate-900/50 px-2 py-1 rounded">
                {formatHash(blockData.parentHash)}
              </code>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">Miner:</span>
              <code className="text-xs font-mono text-blue-300 bg-slate-900/50 px-2 py-1 rounded">
                {formatAddress(blockData.miner)}
              </code>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">Difficulty:</span>
              <span className="text-sm font-mono text-purple-300">{blockData.difficulty.toLocaleString()}</span>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="transactions">
          <ScrollArea className="h-48">
            <div className="space-y-2">
              {blockData.transactions.map((tx, index) => (
                <div key={tx.hash} className="p-3 bg-slate-800/30 rounded border border-slate-700/50">
                  <div className="flex items-center justify-between mb-2">
                    <code className="text-xs font-mono text-blue-300">{formatHash(tx.hash)}</code>
                    <Badge
                      className={
                        tx.status === "success" ? "bg-green-500/20 text-green-300" : "bg-red-500/20 text-red-300"
                      }
                    >
                      {tx.status}
                    </Badge>
                  </div>
                  <div className="text-xs space-y-1">
                    <div className="flex justify-between">
                      <span className="text-gray-400">From:</span>
                      <code className="text-gray-300">{formatAddress(tx.from)}</code>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">To:</span>
                      <code className="text-gray-300">{formatAddress(tx.to)}</code>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Value:</span>
                      <span className="text-teal-300">{tx.value} ETH</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="technical" className="space-y-3">
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">State Root:</span>
              <code className="text-xs font-mono text-purple-300 bg-slate-900/50 px-2 py-1 rounded">
                {formatHash(blockData.stateRoot)}
              </code>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">Gas Utilization:</span>
              <span className="text-sm text-orange-300">
                {((blockData.gasUsed / blockData.gasLimit) * 100).toFixed(1)}%
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">Block Size:</span>
              <span className="text-sm text-gray-300">{(Math.random() * 100 + 50).toFixed(1)} KB</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">Uncle Blocks:</span>
              <span className="text-sm text-gray-300">{Math.floor(Math.random() * 3)}</span>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
