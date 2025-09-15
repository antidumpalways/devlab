"use client"

import { useEffect, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"

interface BlockchainEvent {
  id: string
  eventType: string
  contractAddress: string
  args: Record<string, any>
  blockNumber: number
  transactionHash: string
  timestamp: number
  gasUsed: number
}

const eventTypes = ["Transfer", "Swap", "Mint", "Burn", "Approval", "Deposit", "Withdraw"]
const contractAddresses = [
  "0x1234567890abcdef1234567890abcdef12345678",
  "0xabcdef1234567890abcdef1234567890abcdef12",
  "0x567890abcdef1234567890abcdef1234567890ab",
  "0xdef1234567890abcdef1234567890abcdef123456",
]

function generateMockEvent(): BlockchainEvent {
  const eventType = eventTypes[Math.floor(Math.random() * eventTypes.length)]
  const contractAddress = contractAddresses[Math.floor(Math.random() * contractAddresses.length)]

  let args: Record<string, any> = {}

  switch (eventType) {
    case "Transfer":
      args = {
        from: `0x${Math.random().toString(16).substr(2, 40)}`,
        to: `0x${Math.random().toString(16).substr(2, 40)}`,
        amount: Math.floor(Math.random() * 10000) + 1,
      }
      break
    case "Swap":
      args = {
        tokenIn: `0x${Math.random().toString(16).substr(2, 40)}`,
        tokenOut: `0x${Math.random().toString(16).substr(2, 40)}`,
        amountIn: Math.floor(Math.random() * 5000) + 100,
        amountOut: Math.floor(Math.random() * 5000) + 100,
      }
      break
    case "Mint":
      args = {
        to: `0x${Math.random().toString(16).substr(2, 40)}`,
        amount: Math.floor(Math.random() * 1000) + 1,
      }
      break
    default:
      args = {
        user: `0x${Math.random().toString(16).substr(2, 40)}`,
        value: Math.floor(Math.random() * 1000) + 1,
      }
  }

  return {
    id: Math.random().toString(36).substr(2, 9),
    eventType,
    contractAddress,
    args,
    blockNumber: Math.floor(1000000 + Math.random() * 100000),
    transactionHash: `0x${Math.random().toString(16).substr(2, 64)}`,
    timestamp: Date.now(),
    gasUsed: Math.floor(21000 + Math.random() * 100000),
  }
}

export function EventStream() {
  const [events, setEvents] = useState<BlockchainEvent[]>([])

  useEffect(() => {
    // Generate initial events
    const initialEvents = Array.from({ length: 20 }, generateMockEvent).sort((a, b) => b.timestamp - a.timestamp)
    setEvents(initialEvents)

    // Add new events periodically
    const interval = setInterval(
      () => {
        const newEvent = generateMockEvent()
        setEvents((prevEvents) => [newEvent, ...prevEvents.slice(0, 99)]) // Keep only latest 100 events
      },
      1000 + Math.random() * 2000,
    ) // Random interval between 1-3 seconds

    return () => clearInterval(interval)
  }, [])

  const formatAddress = (address: string) => `${address.slice(0, 6)}...${address.slice(-4)}`

  const formatArgs = (args: Record<string, any>) => {
    return Object.entries(args)
      .map(([key, value]) => {
        if (typeof value === "string" && value.startsWith("0x")) {
          return `${key}: ${formatAddress(value)}`
        }
        return `${key}: ${value}`
      })
      .join(", ")
  }

  const getEventColor = (eventType: string) => {
    const colors: Record<string, string> = {
      Transfer: "bg-teal-500/20 text-teal-300 border-teal-400/30",
      Swap: "bg-blue-500/20 text-blue-300 border-blue-400/30",
      Mint: "bg-green-500/20 text-green-300 border-green-400/30",
      Burn: "bg-red-500/20 text-red-300 border-red-400/30",
      Approval: "bg-yellow-500/20 text-yellow-300 border-yellow-400/30",
      Deposit: "bg-purple-500/20 text-purple-300 border-purple-400/30",
      Withdraw: "bg-orange-500/20 text-orange-300 border-orange-400/30",
    }
    return colors[eventType] || "bg-gray-500/20 text-gray-300 border-gray-400/30"
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-400">Showing latest {events.length} events</p>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-teal-300">Live</span>
        </div>
      </div>

      <ScrollArea className="h-96">
        <div className="space-y-2">
          {events.map((event, index) => (
            <div
              key={event.id}
              className={`p-4 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:bg-slate-700/70 transition-all duration-200 ${
                index === 0 ? "animate-in slide-in-from-top-2 duration-300" : ""
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <Badge className={getEventColor(event.eventType)}>{event.eventType}</Badge>
                  <span className="text-sm text-gray-400">Block #{event.blockNumber.toLocaleString()}</span>
                  <span className="text-sm text-gray-500">
                    {new Date(event.timestamp).toLocaleTimeString([], { hour12: false })}
                  </span>
                </div>
                <span className="text-xs text-gray-500">{event.gasUsed.toLocaleString()} gas</span>
              </div>

              <div className="space-y-1 text-sm">
                <div className="flex items-center space-x-2">
                  <span className="text-gray-400">Contract:</span>
                  <code className="text-teal-300 bg-slate-900/50 px-2 py-1 rounded text-xs font-mono">
                    {formatAddress(event.contractAddress)}
                  </code>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-gray-400">Args:</span>
                  <code className="text-blue-300 bg-slate-900/50 px-2 py-1 rounded text-xs font-mono">
                    {formatArgs(event.args)}
                  </code>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-gray-400">Tx:</span>
                  <code className="text-gray-300 bg-slate-900/50 px-2 py-1 rounded text-xs font-mono">
                    {formatAddress(event.transactionHash)}
                  </code>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
