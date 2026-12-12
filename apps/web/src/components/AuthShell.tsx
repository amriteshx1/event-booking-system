import { Ticket } from 'lucide-react';
import * as React from 'react';

interface AuthShellProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export function AuthShell({ title, subtitle, children }: AuthShellProps) {
  return (
    <div className="min-h-screen bg-[#F4F6F8] lg:grid lg:grid-cols-12">
      <aside className="hidden bg-[#0C1821] p-10 text-[#F4F6F8] lg:col-span-5 lg:flex lg:flex-col lg:justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F766E] text-white">
            <Ticket className="h-5 w-5" />
          </span>
          <span className="font-[var(--font-display)] text-lg font-bold tracking-tight">
            StagePass
          </span>
        </div>

        <div className="max-w-md space-y-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#5EEAD4]">
            Box Office · Live Inventory
          </p>
          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-white">
            Reserve seats for concerts, conferences, sports, and theatre.
          </h1>
          <p className="text-sm leading-relaxed text-[#9DB0BF]">
            Real-time seat availability, locked-in booking prices, and instant
            cancellations before doors open.
          </p>
        </div>

        <div className="border-t border-white/10 pt-6 font-mono text-xs text-[#6E8496]">
          STAGEPASS TICKETING SYSTEM
        </div>
      </aside>

      <main className="flex min-h-screen flex-col justify-center px-6 py-12 lg:col-span-7 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F766E] text-white">
              <Ticket className="h-5 w-5" />
            </span>
            <span className="font-[var(--font-display)] text-lg font-bold tracking-tight text-[#0C1821]">
              StagePass
            </span>
          </div>

          <div className="rounded-2xl border border-[#DCE2E8] bg-white p-7 shadow-xs sm:p-8">
            <div className="mb-6 space-y-1.5">
              <h2 className="text-2xl font-bold tracking-tight text-[#0C1821]">
                {title}
              </h2>
              <p className="text-sm text-[#4B5C6B]">{subtitle}</p>
            </div>
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
