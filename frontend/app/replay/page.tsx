import { Sidebar } from "@/components/layout/sidebar"
import { TimelineSlider } from "@/components/replay/timeline-slider"
import { BlockSnapshot } from "@/components/replay/block-snapshot"
import { StateViewer } from "@/components/replay/state-viewer"

export default function ReplayPage() {
  return (
    <div className="flex min-h-screen bg-[#0b0f19]">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-teal-300 text-glow mb-2">Replay Timeline</h1>
            <p className="text-gray-400">Scrub through block history and explore state snapshots</p>
          </div>

          {/* Timeline Slider */}
          <section>
            <div className="rounded-xl bg-slate-900/50 border border-teal-400/30 p-6 hover:shadow-teal-500/30 transition-all duration-300">
              <h3 className="text-xl font-bold text-teal-300 mb-6">Block Timeline</h3>
              <TimelineSlider />
            </div>
          </section>

          {/* Block Snapshot and State Viewer */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <section>
              <div className="rounded-xl bg-slate-900/50 border border-blue-400/30 p-6 hover:shadow-blue-500/30 transition-all duration-300">
                <h3 className="text-xl font-bold text-blue-300 mb-4">Block Snapshot</h3>
                <BlockSnapshot />
              </div>
            </section>

            <section>
              <div className="rounded-xl bg-slate-900/50 border border-purple-400/30 p-6 hover:shadow-purple-500/30 transition-all duration-300">
                <h3 className="text-xl font-bold text-purple-300 mb-4">State Changes</h3>
                <StateViewer />
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}
