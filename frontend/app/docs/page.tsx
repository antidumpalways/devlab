import { Sidebar } from "@/components/layout/sidebar"
import { DocsSidebar } from "@/components/docs/docs-sidebar"
import { DocsContent } from "@/components/docs/docs-content"

export default function DocsPage() {
  return (
    <div className="flex min-h-screen bg-[#0b0f19]">
      <Sidebar />
      <div className="flex flex-1">
        <DocsSidebar />
        <main className="flex-1 p-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-teal-300 text-glow mb-2">SDK Documentation</h1>
              <p className="text-gray-400">
                Complete guide to building on Somnia blockchain with code samples and best practices
              </p>
            </div>
            <DocsContent />
          </div>
        </main>
      </div>
    </div>
  )
}
