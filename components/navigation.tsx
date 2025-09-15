"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { BarChart3, Activity, History, Bomb, BookOpen, Home } from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/", icon: Home },
  { name: "Event Stream", href: "/events", icon: Activity },
  { name: "Replay Timeline", href: "/replay", icon: History },
  { name: "Profiler", href: "/profiler", icon: BarChart3 },
  { name: "Chaos Mode", href: "/chaos", icon: Bomb },
  { name: "SDK Docs", href: "/docs", icon: BookOpen },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="flex flex-col space-y-2 p-4">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-teal-300 text-glow">Somnia DevLab</h1>
        <p className="text-sm text-muted-foreground">Blockchain Developer Tools</p>
      </div>

      {navigation.map((item) => {
        const Icon = item.icon
        const isActive = pathname === item.href

        return (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
              isActive
                ? "bg-teal-500/20 text-teal-300 border border-teal-400/30 glow-teal"
                : "text-gray-300 hover:text-teal-300 hover:bg-slate-800/50",
            )}
          >
            <Icon className="h-5 w-5" />
            <span>{item.name}</span>
          </Link>
        )
      })}
    </nav>
  )
}
