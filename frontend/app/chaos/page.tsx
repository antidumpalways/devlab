import { Sidebar } from "@/components/layout/sidebar"
import { ChaosController } from "@/components/chaos/chaos-controller"
import { ChaosMetrics } from "@/components/chaos/chaos-metrics"
import { ChaosCharts } from "@/components/chaos/chaos-charts"

export default function ChaosPage() {
  return (
    <div className="flex min-h-screen bg-[#0b0f19]">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-red-400 text-glow mb-2">Chaos Mode</h1>
            <p className="text-gray-400">Stress test the network with controlled chaos and monitor system resilience</p>
          </div>

          {/* Chaos Controller */}
          <section>
            <div className="rounded-xl bg-slate-900/50 border border-red-400/30 p-6 hover:shadow-red-500/30 transition-all duration-300">
              <h3 className="text-xl font-bold text-red-300 mb-6">Chaos Test Controller</h3>
              <ChaosController />
            </div>
          </section>

          {/* Chaos Metrics */}
          <section>
            <h2 className="text-2xl font-bold text-red-300 mb-6">Chaos Test Metrics</h2>
            <ChaosMetrics />
          </section>

          {/* Chaos Charts */}
          <section>
            <h2 className="text-2xl font-bold text-orange-300 mb-6">System Impact Analysis</h2>
            <ChaosCharts />
          </section>
        </div>
      </main>
    </div>
  )
}
