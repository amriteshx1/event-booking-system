import {
  ArrowRight,
  CalendarDays,
  Check,
  Lock,
  Minus,
  Plus,
  RotateCcw,
  Search,
  ShieldCheck,
  Ticket,
} from 'lucide-react';
import * as React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { cn, formatCurrency } from '@/lib/utils';

interface PreviewShow {
  id: string;
  category: string;
  code: string;
  title: string;
  venue: string;
  month: string;
  day: string;
  weekday: string;
  time: string;
  price: number;
  seats: number;
}

const PREVIEW_SHOWS: PreviewShow[] = [
  {
    id: 'concert',
    category: 'Concert',
    code: 'CONC-2027-01',
    title: 'Midnight Echoes Live',
    venue: 'Grand Arena Auditorium',
    month: 'DEC',
    day: '27',
    weekday: 'Sun',
    time: '7:00 PM',
    price: 79.5,
    seats: 120,
  },
  {
    id: 'conference',
    category: 'Conference',
    code: 'CONF-2027-01',
    title: 'Full-Stack Engineering Summit',
    venue: 'Metro Convention Center',
    month: 'JAN',
    day: '02',
    weekday: 'Sat',
    time: '9:00 AM',
    price: 199.0,
    seats: 250,
  },
  {
    id: 'sports',
    category: 'Sports',
    code: 'SPRT-2027-01',
    title: 'City Championship Finals',
    venue: 'National Sports Stadium',
    month: 'DEC',
    day: '22',
    weekday: 'Tue',
    time: '5:00 PM',
    price: 45.0,
    seats: 80,
  },
  {
    id: 'theatre',
    category: 'Theatre',
    code: 'THTR-2027-01',
    title: 'The Glass Horizon',
    venue: 'Royal Civic Theatre',
    month: 'JAN',
    day: '11',
    weekday: 'Mon',
    time: '6:00 PM',
    price: 62.0,
    seats: 45,
  },
];

const CATEGORIES_PROGRAM = [
  {
    index: '01',
    name: 'Concerts',
    summary: 'Arena headliners, symphonies, and intimate acoustic sessions.',
    sample: 'Live seat counters down to the final ticket',
  },
  {
    index: '02',
    name: 'Conferences',
    summary: 'Engineering summits, design symposiums, and technical workshops.',
    sample: 'Filter by venue, date window, and price cap',
  },
  {
    index: '03',
    name: 'Sports',
    summary: 'Championship finals, stadium fixtures, and seasonal tournaments.',
    sample: 'Concurrent booking locks prevent overselling',
  },
  {
    index: '04',
    name: 'Theatre',
    summary: 'Opening-night dramas, repertory plays, and stage premieres.',
    sample: 'Locked admission pricing at the moment of booking',
  },
];

const STEPS = [
  {
    number: '01',
    icon: Search,
    title: 'Discover & Filter',
    description:
      'Browse upcoming shows chronologically or combine filters across event name, venue, category, date range, and ticket price.',
  },
  {
    number: '02',
    icon: Lock,
    title: 'Lock Your Seats',
    description:
      'Select your ticket count with live cent-accurate totals. Every reservation locks inventory atomically so seats are never double-sold.',
  },
  {
    number: '03',
    icon: RotateCcw,
    title: 'Manage or Cancel',
    description:
      'Keep every pass in My Bookings with full price snapshots. Cancel any confirmed booking before doors open to release seats instantly.',
  },
];

export function LandingPage() {
  const [activeId, setActiveId] = React.useState<string>('concert');
  const [previewQty, setPreviewQty] = React.useState<number>(2);

  const activeShow =
    PREVIEW_SHOWS.find((s) => s.id === activeId) ?? PREVIEW_SHOWS[0]!;
  const previewTotal =
    (Math.round(activeShow.price * 100) * previewQty) / 100;

  return (
    <div className="min-h-screen bg-[#F4F6F8] text-[#0C1821]">
      {/* Sticky Minimal Header */}
      <header className="sticky top-0 z-40 border-b border-[#DCE2E8] bg-white/88 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            to="/"
            className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F766E] text-white shadow-2xs">
              <Ticket className="h-4 w-4" />
            </span>
            <span className="font-[var(--font-display)] text-base font-bold tracking-[-0.02em]">
              StagePass
            </span>
          </Link>

          <nav
            aria-label="Landing navigation"
            className="hidden items-center gap-7 text-sm font-medium text-[#4B5C6B] md:flex"
          >
            <a
              href="#categories"
              className="transition-colors hover:text-[#0C1821]"
            >
              Categories
            </a>
            <a
              href="#how-it-works"
              className="transition-colors hover:text-[#0C1821]"
            >
              How it works
            </a>
            <a
              href="#organizers"
              className="transition-colors hover:text-[#0C1821]"
            >
              For organizers
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <Button asChild variant="ghost" size="sm">
              <Link to="/login">Sign in</Link>
            </Button>
            <Button asChild size="sm">
              <Link to="/register">Get started</Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="border-b border-[#DCE2E8] bg-white">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE2E8] bg-[#F4F6F8] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#0F766E]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0F766E]" />
                Live Box Office · Real-Time Inventory
              </div>

              <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-[#0C1821] sm:text-5xl lg:text-[54px]">
                Live events, reserved without the guesswork.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4B5C6B] sm:text-lg">
                Discover concerts, conferences, sports, and theatre with live
                seat counts, locked-in admission pricing, and instant
                cancellations before doors open.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button asChild size="lg" className="group">
                  <Link to="/register">
                    Create free account
                    <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/login">Sign in to box office</Link>
                </Button>
              </div>

              <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#EBF0F4] pt-6 font-mono text-xs text-[#4B5C6B]">
                <li className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#0F766E]" />
                  Atomic seat locking
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#0F766E]" />
                  Price-locked receipts
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#0F766E]" />
                  Pre-show cancellation
                </li>
              </ul>
            </div>

            {/* Interactive Ticket-Stub Preview */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#1B2F3E] bg-[#0C1821] bg-boxoffice-grid p-5 text-white shadow-[0_24px_60px_-20px_rgba(12,24,33,0.4)] sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#5EEAD4]">
                    Interactive Pass Preview
                  </span>
                  <span className="font-mono text-[10px] text-[#7890A1]">
                    LIVE CALCULATION
                  </span>
                </div>

                {/* Category switcher */}
                <div
                  role="tablist"
                  aria-label="Preview event category"
                  className="mt-3.5 grid grid-cols-4 gap-1 rounded-xl border border-white/10 bg-white/5 p-1"
                >
                  {PREVIEW_SHOWS.map((show) => {
                    const selected = show.id === activeShow.id;
                    return (
                      <button
                        key={show.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveId(show.id)}
                        className={cn(
                          'rounded-lg px-2 py-1.5 text-[11px] font-semibold transition-all duration-150',
                          selected
                            ? 'bg-[#0F766E] text-white shadow-2xs'
                            : 'text-[#9DB0BF] hover:text-white'
                        )}
                      >
                        {show.category}
                      </button>
                    );
                  })}
                </div>

                {/* Perforated Ticket Card */}
                <div className="relative mt-4 overflow-hidden rounded-xl border border-[#DCE2E8] bg-white text-[#0C1821]">
                  <div className="flex items-start gap-3.5 p-4">
                    <div className="flex w-13 shrink-0 flex-col items-center justify-center rounded-lg border border-[#DCE2E8] bg-[#F4F6F8] py-2 text-center">
                      <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#0F766E]">
                        {activeShow.month}
                      </span>
                      <span className="mt-0.5 font-[var(--font-display)] text-xl font-bold leading-none tabular-nums">
                        {activeShow.day}
                      </span>
                      <span className="mt-0.5 font-mono text-[10px] text-[#788999]">
                        {activeShow.weekday}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-mono text-[11px] text-[#4B5C6B]">
                          {activeShow.code}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#15803D] tabular-nums">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
                          {activeShow.seats} seats
                        </span>
                      </div>
                      <h2 className="mt-1.5 text-base font-bold leading-snug tracking-[-0.015em] text-[#0C1821]">
                        {activeShow.title}
                      </h2>
                      <p className="mt-1 truncate text-xs text-[#4B5C6B]">
                        {activeShow.venue} ·{' '}
                        <span className="font-mono tabular-nums">
                          {activeShow.time}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Perforated Seam */}
                  <div className="relative border-t border-dashed border-[#CBD5DF] bg-[#F8FAFC] px-4 py-3.5">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-2.5 -top-2.5 h-5 w-5 rounded-full border border-[#1B2F3E] bg-[#0C1821]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-2.5 -top-2.5 h-5 w-5 rounded-full border border-[#1B2F3E] bg-[#0C1821]"
                    />

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          aria-label="Decrease preview tickets"
                          disabled={previewQty <= 1}
                          onClick={() =>
                            setPreviewQty((q) => Math.max(1, q - 1))
                          }
                          className="flex h-7 w-7 items-center justify-center rounded-md border border-[#CBD5DF] bg-white text-[#0C1821] transition-colors hover:bg-[#EBF0F4] disabled:opacity-40"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span
                          data-testid="preview-qty"
                          className="min-w-[4.75rem] whitespace-nowrap text-center font-mono text-xs font-semibold text-[#0C1821] tabular-nums"
                        >
                          {previewQty}{' '}
                          {previewQty === 1 ? 'ticket' : 'tickets'}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase preview tickets"
                          disabled={previewQty >= 6}
                          onClick={() =>
                            setPreviewQty((q) => Math.min(6, q + 1))
                          }
                          className="flex h-7 w-7 items-center justify-center rounded-md border border-[#CBD5DF] bg-white text-[#0C1821] transition-colors hover:bg-[#EBF0F4] disabled:opacity-40"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#788999]">
                          Locked total
                        </p>
                        <p
                          data-testid="preview-total"
                          className="font-mono text-lg font-semibold text-[#0C1821] tabular-nums"
                        >
                          {formatCurrency(previewTotal)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-xs text-[#9DB0BF]">
                  <span>Sample format · Sign in for live inventory</span>
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-1 font-semibold text-[#5EEAD4] hover:underline underline-offset-4"
                  >
                    Open box office
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Season Program / Categories */}
        <section id="categories" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
                Program Index
              </p>
              <h2 className="mt-1.5 text-3xl font-bold tracking-[-0.02em] text-[#0C1821]">
                Built for every kind of live room
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#4B5C6B]">
              One consistent ticket format across concerts, summits, matches,
              and stage shows.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES_PROGRAM.map((cat) => (
              <div
                key={cat.index}
                className="flex flex-col justify-between rounded-2xl border border-[#DCE2E8] bg-white p-5 transition-colors hover:border-[#B6C4D1]"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#0F766E]">
                    {cat.index}
                  </span>
                  <h3 className="mt-3 text-xl font-bold tracking-[-0.015em] text-[#0C1821]">
                    {cat.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5C6B]">
                    {cat.summary}
                  </p>
                </div>
                <p className="mt-5 border-t border-dashed border-[#DCE2E8] pt-3.5 font-mono text-[11px] text-[#64748B]">
                  {cat.sample}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section
          id="how-it-works"
          className="border-y border-[#DCE2E8] bg-white py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
                How It Works
              </p>
              <h2 className="mt-1.5 text-3xl font-bold tracking-[-0.02em] text-[#0C1821]">
                From discovery to confirmed pass in three steps
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.number} className="space-y-3.5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE2E8] bg-[#F4F6F8] text-[#0F766E]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#788999]">
                        STEP {step.number}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold tracking-[-0.015em] text-[#0C1821]">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#4B5C6B]">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* For Organizers / Admin Studio */}
        <section
          id="organizers"
          className="bg-[#0C1821] bg-boxoffice-grid py-16 text-white sm:py-20"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#5EEAD4]">
                <ShieldCheck className="h-4 w-4" />
                Admin Studio
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-[-0.02em] text-white sm:text-4xl">
                Strict inventory control for box-office operators
              </h2>
              <p className="text-sm leading-relaxed text-[#9DB0BF] sm:text-base">
                Publish new events with guaranteed unique codes, update venue
                schedules or ticket prices without altering historical receipts,
                expand capacity atomically with Add Seats, and protect events
                with active booking records from accidental deletion.
              </p>
              <div className="pt-2">
                <Button asChild size="lg">
                  <Link to="/login">
                    Sign in as organizer
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#11222E]/90">
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 font-mono text-[11px] text-[#9DB0BF]">
                  <span>ADMIN STUDIO · INVENTORY LEDGER</span>
                  <span className="text-[#5EEAD4]">RBAC PROTECTED</span>
                </div>
                <div className="divide-y divide-white/8 text-sm">
                  {[
                    {
                      code: 'CONC-2027-01',
                      name: 'Midnight Echoes Live',
                      seats: '120 seats',
                      price: '$79.50',
                      action: '+ Add Seats',
                    },
                    {
                      code: 'CONF-2027-01',
                      name: 'Full-Stack Engineering Summit',
                      seats: '250 seats',
                      price: '$199.00',
                      action: 'Edit details',
                    },
                    {
                      code: 'CONC-2027-02',
                      name: 'Acoustic Unplugged Evening',
                      seats: '0 (Sold Out)',
                      price: '$55.00',
                      action: '+ Add Seats',
                    },
                  ].map((row) => (
                    <div
                      key={row.code}
                      className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5"
                    >
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] text-[#5EEAD4]">
                          {row.code}
                        </p>
                        <p className="mt-0.5 font-semibold text-white">
                          {row.name}
                        </p>
                      </div>
                      <div className="flex items-center gap-4 font-mono text-xs tabular-nums">
                        <span className="text-[#9DB0BF]">{row.price}</span>
                        <span
                          className={cn(
                            'rounded-md px-2 py-0.5',
                            row.seats.startsWith('0')
                              ? 'bg-[#BE123C]/25 text-[#FDA4AF]'
                              : 'bg-[#0F766E]/25 text-[#5EEAD4]'
                          )}
                        >
                          {row.seats}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#DCE2E8] bg-white p-7 sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E]">
                <CalendarDays className="h-4 w-4" />
                Open Box Office
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[#0C1821] sm:text-3xl">
                Ready to reserve your next seat?
              </h2>
              <p className="mt-1.5 text-sm text-[#4B5C6B]">
                Create an account in seconds or sign in to view live upcoming
                events and manage your passes.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link to="/register">Create account</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/login">Sign in</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#DCE2E8] bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-[#64748B] sm:flex-row sm:px-6">
          <div className="flex items-center gap-2 font-mono">
            <span className="font-semibold text-[#0C1821]">STAGEPASS</span>
            <span>·</span>
            <span>Event Ticket Booking System</span>
          </div>
          <div className="flex items-center gap-5 font-medium">
            <Link to="/login" className="hover:text-[#0C1821]">
              Sign in
            </Link>
            <Link to="/register" className="hover:text-[#0C1821]">
              Create account
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
