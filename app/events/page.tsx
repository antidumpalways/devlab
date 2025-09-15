import { Sidebar } from "@/components/layout/sidebar"
import { EventStream } from "@/components/events/event-stream"
import { EventsChart } from "@/components/events/events-chart"
import { EventFilters } from "@/components/events/event-filters"

export default function EventsPage() {
  return (
    <div className="flex min-h-screen bg-[#0b0f19]">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-teal-300 text-glow mb-2">Realtime Event Stream</h1>
            <p className="text-gray-400">Monitor live contract events and blockchain activity</p>
          </div>

          {/* Event Filters */}
          <section>
            <EventFilters />
          </section>

          {/* Events Per Second Chart */}
          <section>
            <div className="rounded-xl bg-slate-900/50 border border-teal-400/30 p-6 hover:shadow-teal-500/30 transition-all duration-300">
              <h3 className="text-xl font-bold text-teal-300 mb-4">Events Per Second</h3>
              <EventsChart />
            </div>
          </section>

          {/* Live Event Stream */}
          <section>
            <div className="rounded-xl bg-slate-900/50 border border-teal-400/30 p-6 hover:shadow-teal-500/30 transition-all duration-300">
              <h3 className="text-xl font-bold text-teal-300 mb-4">Live Events</h3>
              <EventStream />
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
