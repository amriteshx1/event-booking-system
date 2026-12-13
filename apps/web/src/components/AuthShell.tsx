import * as React from 'react';
import { Link } from 'react-router-dom';

interface AuthShellProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export function AuthShell({ title, subtitle, children }: AuthShellProps) {
  return (
    <div className="min-h-screen bg-[#FAF9F6] lg:grid lg:grid-cols-12">
      <aside className="relative hidden overflow-hidden bg-[#09090B] p-10 text-white lg:col-span-5 lg:flex lg:flex-col lg:justify-between xl:p-12">
        <img
          src="/images/theatre.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/55 to-[#09090B]/40"
        />

        <Link
          to="/"
          className="relative z-10 inline-flex w-fit items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF4D1C]" />
          <span className="font-editorial text-xl font-bold tracking-[-0.03em] text-white">
            StagePass
          </span>
        </Link>

        <div className="relative z-10 max-w-md space-y-4">
          <p className="font-mono text-xs text-[#FF4D1C]">Live Box Office</p>
          <h1 className="font-editorial text-5xl font-bold leading-[0.96] tracking-[-0.04em] text-white">
            Your seats are waiting.
          </h1>
          <p className="text-sm leading-relaxed text-white/75">
            Concerts, conferences, sports, and theatre — real-time seat counts,
            locked admission prices, and instant cancellations before doors
            open.
          </p>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
          <span>StagePass</span>
          <span>Atomic Reservations</span>
        </div>
      </aside>

      <main className="flex min-h-screen flex-col justify-center px-5 py-10 sm:px-8 lg:col-span-7 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-2 lg:hidden"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF4D1C]" />
            <span className="font-editorial text-xl font-bold tracking-[-0.03em] text-[#111111]">
              StagePass
            </span>
          </Link>

          <div className="rounded-2xl border border-[#E5E2D9] bg-white p-7 shadow-[0_12px_40px_-24px_rgba(17,17,17,0.14)] sm:p-9">
            <div className="mb-6 space-y-1.5">
              <h2 className="font-editorial text-3xl font-bold tracking-[-0.03em] text-[#111111]">
                {title}
              </h2>
              <p className="text-sm text-[#52525B]">{subtitle}</p>
            </div>
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
