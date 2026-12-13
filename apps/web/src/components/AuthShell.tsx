import * as React from 'react';
import { Link } from 'react-router-dom';

interface AuthShellProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export function AuthShell({ title, subtitle, children }: AuthShellProps) {
  return (
    <div className="min-h-screen bg-[#F7F6F2] lg:grid lg:grid-cols-12">
      <aside className="relative hidden overflow-hidden bg-[#111111] p-10 text-white lg:col-span-5 lg:flex lg:flex-col lg:justify-between xl:p-12">
        <img
          src="/images/theatre.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/50 to-[#111111]/35"
        />

        <Link
          to="/"
          className="relative z-10 w-fit rounded font-editorial text-lg font-semibold tracking-[-0.03em] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        >
          StagePass
        </Link>

        <div className="relative z-10 max-w-sm space-y-3">
          <h1 className="font-editorial text-4xl font-semibold leading-[1.04] tracking-[-0.035em] text-white">
            Your seats are waiting.
          </h1>
          <p className="text-sm leading-relaxed text-white/75">
            Concerts, conferences, sports, and theatre — real-time seat counts,
            fixed prices at checkout, and pre-show cancellations.
          </p>
        </div>

        <p className="relative z-10 text-xs text-white/45">
          © 2026 StagePass
        </p>
      </aside>

      <main className="flex min-h-screen flex-col justify-center px-5 py-10 sm:px-8 lg:col-span-7 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <Link
            to="/"
            className="mb-8 inline-block font-editorial text-lg font-semibold tracking-[-0.03em] text-[#111111] lg:hidden"
          >
            StagePass
          </Link>

          <div className="rounded-xl border border-[#E5E2D9] bg-white p-7 shadow-[0_10px_30px_-20px_rgba(17,17,17,0.12)] sm:p-8">
            <div className="mb-6 space-y-1">
              <h2 className="font-editorial text-2xl font-semibold tracking-[-0.03em] text-[#111111]">
                {title}
              </h2>
              <p className="text-sm text-[#57554F]">{subtitle}</p>
            </div>
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
