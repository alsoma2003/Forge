import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import TrainerSidebar from './TrainerSidebar';
import { Menu } from 'lucide-react';

export default function TrainerLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-forge-bg flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-30 lg:hidden transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <TrainerSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="flex-1 lg:ml-64 min-h-screen">
        {/* Mobile header */}
        <div className="lg:hidden sticky top-0 z-20 bg-forge-card/80 backdrop-blur-lg border-b border-forge-border px-4 py-3 flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-xl bg-forge-surface border border-forge-border hover:border-forge-accent/30 transition-colors"
          >
            <Menu className="w-5 h-5 text-forge-text" />
          </button>
          <h1 className="text-sm font-bold text-forge-text tracking-tight">FORGE</h1>
        </div>

        <div className="p-4 md:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}
