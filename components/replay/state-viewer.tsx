"use client"

import { useState, useEffect } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface StateChange {
  address: string
  type: "balance" | "storage" | "code" | "nonce"
  field: string
  oldValue: string
  newValue: string
  change: "increase" | "decrease" | "modified"
}

interface AccountState {
  address: string
  balance: string
  nonce: number
  codeHash: string
  storageChanges: number
}

export function StateViewer() {
  const [stateChanges, setStateChanges] = useState<StateChange[]>([])
  const [accountStates, setAccountStates] = useState<AccountState[]>([])

  useEffect(() => {
    const generateStateChanges = (): StateChange[] => {
      const changes: StateChange[] = []
      const changeCount = Math.floor(5 + Math.random() * 15)

      for (let i = 0; i < changeCount; i++) {
        const types = ["balance", "storage", "code", "nonce"] as const
        const type = types[Math.floor(Math.random() * types.length)]

        let field = type
        let oldValue = ""
        let newValue = ""
        let change: "increase" | "decrease" | "modified" = "modified"

        switch (type) {
          case "balance":
            const oldBalance = Math.random() * 100
            const newBalance = oldBalance + (Math.random() - 0.5) * 20
            oldValue = oldBalance.toFixed(4)
            newValue = newBalance.toFixed(4)
            change = newBalance > oldBalance ? "increase" : "decrease"
            break
          case "storage":
            field = `slot_${Math.floor(Math.random() * 100)}`
            oldValue = `0x${Math.random().toString(16).substr(2, 64)}`
            newValue = `0x${Math.random().toString(16).substr(2, 64)}`
            break
          case "nonce":
            const oldNonce = Math.floor(Math.random() * 100)
            const newNonce = oldNonce + 1
            oldValue = oldNonce.toString()
            newValue = newNonce.toString()
            change = "increase"
            break
          case "code":
            oldValue = "0x"
            newValue = `0x${Math.random().toString(16).substr(2, 100)}...`
            break
        }

        changes.push({
          address: `0x${Math.random().toString(16).substr(2, 40)}`,
          type,
          field,
          oldValue,
          newValue,
          change,
        })
      }

      return changes
    }

    const generateAccountStates = (): AccountState[] => {
      const accounts: AccountState[] = []
      const accountCount = Math.floor(3 + Math.random() * 7)

      for (let i = 0; i < accountCount; i++) {
        accounts.push({
          address: `0x${Math.random().toString(16).substr(2, 40)}`,
          balance: (Math.random() * 1000).toFixed(4),
          nonce: Math.floor(Math.random() * 100),
          codeHash: `0x${Math.random().toString(16).substr(2, 64)}`,
          storageChanges: Math.floor(Math.random() * 10),
        })
      }

      return accounts
    }

    setStateChanges(generateStateChanges())
    setAccountStates(generateAccountStates())

    // Update state data every 6 seconds
    const interval = setInterval(() => {
      setStateChanges(generateStateChanges())
      setAccountStates(generateAccountStates())
    }, 6000)

    return () => clearInterval(interval)
  }, [])

  const formatAddress = (address: string) => `${address.slice(0, 6)}...${address.slice(-4)}`
  const formatHash = (hash: string) => `${hash.slice(0, 10)}...${hash.slice(-8)}`

  const getChangeIcon = (change: string) => {
    switch (change) {
      case "increase":
        return <TrendingUp className="h-3 w-3 text-green-400" />
      case "decrease":
        return <TrendingDown className="h-3 w-3 text-red-400" />
      default:
        return <Minus className="h-3 w-3 text-yellow-400" />
    }
  }

  const getChangeColor = (change: string) => {
    switch (change) {
      case "increase":
        return "text-green-300"
      case "decrease":
        return "text-red-300"
      default:
        return "text-yellow-300"
    }
  }

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      balance: "bg-green-500/20 text-green-300 border-green-400/30",
      storage: "bg-blue-500/20 text-blue-300 border-blue-400/30",
      code: "bg-purple-500/20 text-purple-300 border-purple-400/30",
      nonce: "bg-orange-500/20 text-orange-300 border-orange-400/30",
    }
    return colors[type] || "bg-gray-500/20 text-gray-300 border-gray-400/30"
  }

  return (
    <div className="space-y-4">
      <Tabs defaultValue="changes" className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-slate-800/50">
          <TabsTrigger
            value="changes"
            className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-300"
          >
            State Changes
          </TabsTrigger>
          <TabsTrigger
            value="accounts"
            className="data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-300"
          >
            Account States
          </TabsTrigger>
        </TabsList>

        <TabsContent value="changes">
          <ScrollArea className="h-80">
            <div className="space-y-2">
              {stateChanges.map((change, index) => (
                <div key={index} className="p-3 bg-slate-800/30 rounded border border-slate-700/50">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <Badge className={getTypeColor(change.type)}>{change.type}</Badge>
                      <code className="text-xs font-mono text-purple-300">{formatAddress(change.address)}</code>
                    </div>
                    <div className="flex items-center space-x-1">
                      {getChangeIcon(change.change)}
                      <span className={`text-xs ${getChangeColor(change.change)}`}>{change.change}</span>
                    </div>
                  </div>

                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Field:</span>
                      <code className="text-gray-300">{change.field}</code>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Old:</span>
                      <code className="text-red-300 bg-slate-900/50 px-1 rounded">
                        {change.type === "balance" ? `${change.oldValue} ETH` : formatHash(change.oldValue)}
                      </code>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">New:</span>
                      <code className="text-green-300 bg-slate-900/50 px-1 rounded">
                        {change.type === "balance" ? `${change.newValue} ETH` : formatHash(change.newValue)}
                      </code>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="accounts">
          <ScrollArea className="h-80">
            <div className="space-y-2">
              {accountStates.map((account, index) => (
                <div key={index} className="p-3 bg-slate-800/30 rounded border border-slate-700/50">
                  <div className="flex items-center justify-between mb-2">
                    <code className="text-sm font-mono text-blue-300">{formatAddress(account.address)}</code>
                    <Badge className="bg-blue-500/20 text-blue-300 border-blue-400/30">
                      {account.storageChanges} changes
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-gray-400">Balance:</span>
                      <p className="text-green-300 font-mono">{account.balance} ETH</p>
                    </div>
                    <div>
                      <span className="text-gray-400">Nonce:</span>
                      <p className="text-orange-300 font-mono">{account.nonce}</p>
                    </div>
                    <div className="col-span-2">
                      <span className="text-gray-400">Code Hash:</span>
                      <p className="text-purple-300 font-mono text-xs">{formatHash(account.codeHash)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>
      </Tabs>
    </div>
  )
}
