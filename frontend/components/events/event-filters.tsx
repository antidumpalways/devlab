"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { X, Filter } from "lucide-react"

interface FilterState {
  contractAddress: string
  eventType: string
  blockRange: string
}

export function EventFilters() {
  const [filters, setFilters] = useState<FilterState>({
    contractAddress: "",
    eventType: "",
    blockRange: "",
  })

  const [activeFilters, setActiveFilters] = useState<string[]>([])

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const applyFilter = (key: keyof FilterState) => {
    const value = filters[key]
    if (value && !activeFilters.includes(`${key}:${value}`)) {
      setActiveFilters((prev) => [...prev, `${key}:${value}`])
    }
  }

  const removeFilter = (filterToRemove: string) => {
    setActiveFilters((prev) => prev.filter((filter) => filter !== filterToRemove))
  }

  const clearAllFilters = () => {
    setActiveFilters([])
    setFilters({ contractAddress: "", eventType: "", blockRange: "" })
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-4 items-end">
        <div className="flex-1 min-w-64">
          <label className="block text-sm font-medium text-teal-300 mb-2">Contract Address</label>
          <div className="flex gap-2">
            <Input
              placeholder="0x..."
              value={filters.contractAddress}
              onChange={(e) => handleFilterChange("contractAddress", e.target.value)}
              className="bg-slate-800/50 border-slate-600 text-gray-300 placeholder-gray-500"
            />
            <Button
              onClick={() => applyFilter("contractAddress")}
              disabled={!filters.contractAddress}
              className="px-3 bg-teal-600 hover:bg-teal-500"
            >
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="min-w-48">
          <label className="block text-sm font-medium text-teal-300 mb-2">Event Type</label>
          <div className="flex gap-2">
            <Select value={filters.eventType} onValueChange={(value) => handleFilterChange("eventType", value)}>
              <SelectTrigger className="bg-slate-800/50 border-slate-600 text-gray-300">
                <SelectValue placeholder="Select event type" />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-600">
                <SelectItem value="Transfer">Transfer</SelectItem>
                <SelectItem value="Swap">Swap</SelectItem>
                <SelectItem value="Mint">Mint</SelectItem>
                <SelectItem value="Burn">Burn</SelectItem>
                <SelectItem value="Approval">Approval</SelectItem>
                <SelectItem value="Deposit">Deposit</SelectItem>
                <SelectItem value="Withdraw">Withdraw</SelectItem>
              </SelectContent>
            </Select>
            <Button
              onClick={() => applyFilter("eventType")}
              disabled={!filters.eventType}
              className="px-3 bg-teal-600 hover:bg-teal-500"
            >
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="min-w-48">
          <label className="block text-sm font-medium text-teal-300 mb-2">Block Range</label>
          <div className="flex gap-2">
            <Select value={filters.blockRange} onValueChange={(value) => handleFilterChange("blockRange", value)}>
              <SelectTrigger className="bg-slate-800/50 border-slate-600 text-gray-300">
                <SelectValue placeholder="Select range" />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-600">
                <SelectItem value="latest-100">Latest 100 blocks</SelectItem>
                <SelectItem value="latest-500">Latest 500 blocks</SelectItem>
                <SelectItem value="latest-1000">Latest 1000 blocks</SelectItem>
                <SelectItem value="custom">Custom range</SelectItem>
              </SelectContent>
            </Select>
            <Button
              onClick={() => applyFilter("blockRange")}
              disabled={!filters.blockRange}
              className="px-3 bg-teal-600 hover:bg-teal-500"
            >
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {activeFilters.length > 0 && (
          <Button
            onClick={clearAllFilters}
            variant="outline"
            className="border-red-500 text-red-400 hover:bg-red-500/10 bg-transparent"
          >
            Clear All
          </Button>
        )}
      </div>

      {/* Active Filters */}
      {activeFilters.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <span className="text-sm text-gray-400">Active filters:</span>
          {activeFilters.map((filter) => {
            const [key, value] = filter.split(":")
            return (
              <Badge
                key={filter}
                variant="secondary"
                className="bg-teal-500/20 text-teal-300 border border-teal-400/30 hover:bg-teal-500/30"
              >
                {key}: {value}
                <button onClick={() => removeFilter(filter)} className="ml-2 hover:text-red-400">
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )
          })}
        </div>
      )}
    </div>
  )
}
