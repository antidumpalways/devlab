import { cn } from "@/lib/utils"

interface MetricCardProps {
  title: string
  value: string | number
  subtitle?: string
  className?: string
  glowColor?: "teal" | "blue" | "purple"
}

export function MetricCard({ title, value, subtitle, className, glowColor = "teal" }: MetricCardProps) {
  const glowClass = glowColor === "teal" ? "glow-teal" : glowColor === "blue" ? "glow-blue" : ""

  return (
    <div
      className={cn(
        "rounded-xl bg-slate-900/50 border border-teal-400/30 shadow-lg p-6 hover:shadow-teal-500/30 transition-all duration-300",
        glowClass,
        className,
      )}
    >
      <h3 className="text-lg font-bold text-teal-300 mb-2">{title}</h3>
      <p className="text-4xl font-mono text-cyan-400 font-bold">{value}</p>
      {subtitle && <p className="text-sm text-muted-foreground mt-2">{subtitle}</p>}
    </div>
  )
}
