import { Ticket } from 'lucide-react';
import * as React from 'react';
import { Link } from 'react-router-dom';

interface AuthShellProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export function AuthShell({ title, subtitle, children }: AuthShellProps) {
  return (
    <div className="min-h-screen bg-[#F4F6F8] lg:grid lg:grid-cols-12">
      <aside className="relative hidden overflow-hidden bg-[#0C1821] bg-boxoffice-grid p-10 text-[#F4F6F8] lg:col-span-5 lg:flex lg:flex-col lg:justify-between xl:p-12">
        <Link
          to="/"
          className="inline-flex w-fit items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F766E] text-white shadow-xs">
            <Ticket className="h-5 w-5" />
          </span>
          <span className="font-[var(--font-display)] text-lg font-bold tracking-tight">
            StagePass
          </span>
        </Link>

        <div className="max-w-md space-y-8">
          <div className="space-y-4">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#5EEAD4]">
              Box Office · Live Inventory
            </p>
            <h1 className="text-4xl font-bold leading-[1.08] tracking-[-0.025em] text-white">
              Reserve seats for concerts, conferences, sports, and theatre.
            </h1>
            <p className="text-sm leading-relaxed text-[#9DB0BF]">
              Real-time seat availability, locked-in booking prices, and instant
              cancellations before doors open.
            </p>
          </div>

          <div
            aria-hidden="true"
            className="relative rounded-xl border border-white/12 bg-[#11222E]/90 backdrop-blur-xs"
          >
            <div className="flex items-start justify-between gap-4 p-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5EEAD4]">
                  CONC-2027-01 · CONCERT
                </p>
                <p className="mt-1 font-[var(--font-display)] text-base font-bold text-white">
                  Midnight Echoes Live
                </p>
                <p className="mt-0.5 text-xs text-[#9DB0BF]">
                  Grand Arena Auditorium
                </p>
              </div>
              <div className="rounded-lg border border-white/10 bg-[#0C1821] px-2.5 py-1.5 text-center font-mono">
                <p className="text-[10px] text-[#5EEAD4]">DEC</p>
                <p className="text-lg font-semibold leading-none text-white tabular-nums">
                  27
                </p>
              </div>
            </div>

            <div className="relative flex items-center justify-between border-t border-dashed border-white/15 px-4 py-3 font-mono text-[11px]">
              <span className="absolute -left-2 -top-2 h-4 w-4 rounded-full bg-[#0C1821]" />
              <span className="absolute -right-2 -top-2 h-4 w-4 rounded-full bg-[#0C1821]" />
              <span className="inline-flex items-center gap-1.5 text-[#5EEAD4]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#5EEAD4]" />
                CONFIRMED · ADMIT 02
              </span>
              <span className="font-semibold text-white tabular-nums">
                $159.00
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-6 font-mono text-[11px] text-[#6E8496]">
          <span>STAGEPASS TICKETING</span>
          <span>ATOMIC SEAT LOCKS</span>
        </div>
      </aside>

      <main className="flex min-h-screen flex-col justify-center px-5 py-10 sm:px-8 lg:col-span-7 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-2.5 rounded-lg lg:hidden"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F766E] text-white">
              <Ticket className="h-5 w-5" />
            </span>
            <span className="font-[var(--font-display)] text-lg font-bold tracking-tight text-[#0C1821]">
              StagePass
            </span>
          </Link>

          <div className="rounded-2xl border border-[#DCE2E8] bg-white p-7 shadow-[0_8px_30px_-16px_rgba(12,24,33,0.12)] sm:p-8">
            <div className="mb-6 space-y-1.5">
              <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#0C1821]">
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
