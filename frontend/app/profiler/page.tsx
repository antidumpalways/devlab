import { Sidebar } from "@/components/layout/sidebar"
import { ProfilerMetrics } from "@/components/profiler/profiler-metrics"
import { FunctionTable } from "@/components/profiler/function-table"
import { PerformanceCharts } from "@/components/profiler/performance-charts"

export default function ProfilerPage() {
  return (
    <div className="flex min-h-screen bg-[#0b0f19]">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-teal-300 text-glow mb-2">Profiler View</h1>
            <p className="text-gray-400">Analyze function performance, gas usage, and execution patterns</p>
          </div>

          {/* Profiler Metrics Overview */}
          <section>
            <h2 className="text-2xl font-bold text-teal-300 mb-6">Performance Overview</h2>
            <ProfilerMetrics />
          </section>

          {/* Performance Charts */}
          <section>
            <h2 className="text-2xl font-bold text-blue-300 mb-6">Performance Trends</h2>
            <PerformanceCharts />
          </section>

          {/* Function Performance Table */}
          <section>
            <div className="rounded-xl bg-slate-900/50 border border-teal-400/30 p-6 hover:shadow-teal-500/30 transition-all duration-300">
              <h3 className="text-xl font-bold text-teal-300 mb-6">Top Functions</h3>
              <FunctionTable />
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
