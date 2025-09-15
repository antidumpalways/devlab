import { Navigation } from "@/components/navigation"

export function Sidebar() {
  return (
    <div className="w-64 bg-slate-900/50 border-r border-slate-700/50 h-screen sticky top-0">
      <Navigation />
    </div>
  )
}
