import { Sidebar } from "@/components/layout/sidebar"
import { LiveMetrics } from "@/components/dashboard/live-metrics"
import { TPSChart } from "@/components/charts/tps-chart"
import { SuccessRateChart } from "@/components/charts/success-rate-chart"
import { LatencyChart } from "@/components/charts/latency-chart"

export default function HomePage() {
  return (
    <div className="flex min-h-screen bg-[#0b0f19]">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-teal-300 text-glow mb-2">Dashboard</h1>
            <p className="text-gray-400">Monitor Somnia blockchain performance and developer tools</p>
          </div>

          {/* Live Metrics Grid */}
          <section>
            <h2 className="text-2xl font-bold text-teal-300 mb-6">Live Metrics</h2>
            <LiveMetrics />
          </section>

          {/* Charts Section */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-xl bg-slate-900/50 border border-teal-400/30 p-6 hover:shadow-teal-500/30 transition-all duration-300">
              <h3 className="text-xl font-bold text-teal-300 mb-4">Successful TPS Over Time</h3>
              <TPSChart />
            </div>

            <div className="rounded-xl bg-slate-900/50 border border-blue-400/30 p-6 hover:shadow-blue-500/30 transition-all duration-300">
              <h3 className="text-xl font-bold text-blue-300 mb-4">Success vs Failure Rate</h3>
              <SuccessRateChart />
            </div>
          </section>

          <section>
            <div className="rounded-xl bg-slate-900/50 border border-blue-400/30 p-6 hover:shadow-blue-500/30 transition-all duration-300">
              <h3 className="text-xl font-bold text-blue-300 mb-4">Latency Over Time</h3>
              <LatencyChart />
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
