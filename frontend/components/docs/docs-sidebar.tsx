"use client"

import type React from "react"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { ChevronDown, ChevronRight, Book, Code, Zap, Shield, Database, Globe } from "lucide-react"

interface DocSection {
  id: string
  title: string
  icon: React.ComponentType<{ className?: string }>
  items: { id: string; title: string }[]
}

const docSections: DocSection[] = [
  {
    id: "getting-started",
    title: "Getting Started",
    icon: Book,
    items: [
      { id: "introduction", title: "Introduction" },
      { id: "installation", title: "Installation" },
      { id: "quick-start", title: "Quick Start" },
      { id: "configuration", title: "Configuration" },
    ],
  },
  {
    id: "core-concepts",
    title: "Core Concepts",
    icon: Zap,
    items: [
      { id: "blockchain-basics", title: "Blockchain Basics" },
      { id: "transactions", title: "Transactions" },
      { id: "smart-contracts", title: "Smart Contracts" },
      { id: "gas-optimization", title: "Gas Optimization" },
    ],
  },
  {
    id: "api-reference",
    title: "API Reference",
    icon: Code,
    items: [
      { id: "web3-provider", title: "Web3 Provider" },
      { id: "contract-interaction", title: "Contract Interaction" },
      { id: "transaction-methods", title: "Transaction Methods" },
      { id: "event-handling", title: "Event Handling" },
    ],
  },
  {
    id: "security",
    title: "Security",
    icon: Shield,
    items: [
      { id: "best-practices", title: "Best Practices" },
      { id: "common-vulnerabilities", title: "Common Vulnerabilities" },
      { id: "audit-checklist", title: "Audit Checklist" },
      { id: "secure-coding", title: "Secure Coding" },
    ],
  },
  {
    id: "data-storage",
    title: "Data & Storage",
    icon: Database,
    items: [
      { id: "state-management", title: "State Management" },
      { id: "storage-patterns", title: "Storage Patterns" },
      { id: "indexing", title: "Event Indexing" },
      { id: "caching", title: "Caching Strategies" },
    ],
  },
  {
    id: "deployment",
    title: "Deployment",
    icon: Globe,
    items: [
      { id: "testnet-deployment", title: "Testnet Deployment" },
      { id: "mainnet-deployment", title: "Mainnet Deployment" },
      { id: "verification", title: "Contract Verification" },
      { id: "monitoring", title: "Monitoring & Analytics" },
    ],
  },
]

export function DocsSidebar() {
  const [activeSection, setActiveSection] = useState("getting-started")
  const [activeItem, setActiveItem] = useState("introduction")
  const [expandedSections, setExpandedSections] = useState<string[]>(["getting-started"])

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) =>
      prev.includes(sectionId) ? prev.filter((id) => id !== sectionId) : [...prev, sectionId],
    )
  }

  const handleItemClick = (sectionId: string, itemId: string) => {
    setActiveSection(sectionId)
    setActiveItem(itemId)
    if (!expandedSections.includes(sectionId)) {
      setExpandedSections((prev) => [...prev, sectionId])
    }
  }

  return (
    <div className="w-80 bg-slate-900/30 border-r border-slate-700/50 h-screen sticky top-0 overflow-y-auto">
      <div className="p-6">
        <h2 className="text-xl font-bold text-teal-300 mb-6">Documentation</h2>

        <nav className="space-y-2">
          {docSections.map((section) => {
            const Icon = section.icon
            const isExpanded = expandedSections.includes(section.id)

            return (
              <div key={section.id}>
                <button
                  onClick={() => toggleSection(section.id)}
                  className={cn(
                    "flex items-center justify-between w-full px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                    activeSection === section.id
                      ? "bg-teal-500/20 text-teal-300 border border-teal-400/30"
                      : "text-gray-300 hover:text-teal-300 hover:bg-slate-800/50",
                  )}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className="h-4 w-4" />
                    <span>{section.title}</span>
                  </div>
                  {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                </button>

                {isExpanded && (
                  <div className="ml-6 mt-2 space-y-1">
                    {section.items.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => handleItemClick(section.id, item.id)}
                        className={cn(
                          "block w-full text-left px-3 py-2 rounded text-sm transition-all duration-200",
                          activeItem === item.id && activeSection === section.id
                            ? "bg-blue-500/20 text-blue-300 border-l-2 border-blue-400"
                            : "text-gray-400 hover:text-blue-300 hover:bg-slate-800/30",
                        )}
                      >
                        {item.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </nav>
      </div>
    </div>
  )
}
