import { ArrowRight, ArrowUpRight, Minus, Plus } from 'lucide-react';
import * as React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { cn, formatCurrency } from '@/lib/utils';

interface RoomScene {
  id: string;
  label: string;
  code: string;
  title: string;
  venue: string;
  caption: string;
  image: string;
  month: string;
  day: string;
  time: string;
  price: number;
  seats: number;
}

const SCENES: RoomScene[] = [
  {
    id: 'concert',
    label: 'Concert',
    code: 'CONC-2027-01',
    title: 'Midnight Echoes Live',
    venue: 'Grand Arena Auditorium',
    caption: 'Grand Arena Auditorium · Acoustic & live stages',
    image: '/images/concert.jpg',
    month: 'DEC',
    day: '27',
    time: '7:00 PM',
    price: 79.5,
    seats: 120,
  },
  {
    id: 'theatre',
    label: 'Theatre',
    code: 'THTR-2027-01',
    title: 'The Glass Horizon',
    venue: 'Royal Civic Theatre',
    caption: 'Royal Civic Theatre · Opening-night premieres',
    image: '/images/theatre.jpg',
    month: 'JAN',
    day: '11',
    time: '6:00 PM',
    price: 62.0,
    seats: 45,
  },
  {
    id: 'conference',
    label: 'Conference',
    code: 'CONF-2027-01',
    title: 'Full-Stack Engineering Summit',
    venue: 'Metro Convention Center',
    caption: 'Metro Convention Center · Talks & summits',
    image: '/images/conference.jpg',
    month: 'JAN',
    day: '02',
    time: '9:00 AM',
    price: 199.0,
    seats: 250,
  },
  {
    id: 'sports',
    label: 'Sports',
    code: 'SPRT-2027-01',
    title: 'City Championship Finals',
    venue: 'National Sports Stadium',
    caption: 'National Sports Stadium · Night fixtures',
    image: '/images/sports.jpg',
    month: 'DEC',
    day: '22',
    time: '5:00 PM',
    price: 45.0,
    seats: 80,
  },
];

const GUARANTEES = [
  {
    title: 'Live room capacity',
    body: 'Sold-out rooms and started events lock automatically so final seats are never double-booked.',
  },
  {
    title: 'Fixed checkout price',
    body: 'Ticket pricing is recorded on your booking at purchase and stays untouched if prices change later.',
  },
  {
    title: 'Instant pre-show cancellation',
    body: 'Cancel any confirmed pass before doors open and release its seats straight back to the venue.',
  },
];

export function LandingPage() {
  const [heroSceneId, setHeroSceneId] = React.useState<string>('concert');
  const [passSceneId, setPassSceneId] = React.useState<string>('concert');
  const [previewQty, setPreviewQty] = React.useState<number>(2);

  const heroScene = SCENES.find((s) => s.id === heroSceneId) ?? SCENES[0]!;
  const passScene = SCENES.find((s) => s.id === passSceneId) ?? SCENES[0]!;
  const previewTotal =
    (Math.round(passScene.price * 100) * previewQty) / 100;

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#111111]">
      <header className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="rounded-lg font-editorial text-lg font-semibold tracking-[-0.03em] text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D1C]"
        >
          StagePass
        </Link>

        <nav
          aria-label="Landing navigation"
          className="hidden items-center gap-7 text-sm font-medium text-[#575550] md:flex"
        >
          <a href="#lineup" className="transition-colors hover:text-[#111111]">
            Lineup
          </a>
          <a href="#passes" className="transition-colors hover:text-[#111111]">
            Box office
          </a>
          <Link to="/login" className="transition-colors hover:text-[#111111]">
            Organizers
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm">
            <Link to="/login">Sign in</Link>
          </Button>
          <Button asChild size="sm">
            <Link to="/register">Get passes</Link>
          </Button>
        </div>
      </header>

      <main>
        {/* 1. Uncluttered Framed Cinema Hero */}
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
          <div className="relative flex min-h-[560px] flex-col justify-end overflow-hidden rounded-2xl bg-[#111111] p-6 text-white shadow-[0_28px_60px_-28px_rgba(17,17,17,0.45)] sm:min-h-[620px] sm:p-10 lg:p-12">
            {SCENES.map((scene) => (
              <img
                key={scene.id}
                src={scene.image}
                alt=""
                aria-hidden="true"
                className={cn(
                  'pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ease-out',
                  scene.id === heroScene.id ? 'opacity-80' : 'opacity-0'
                )}
              />
            ))}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/45 to-transparent"
            />

            <div className="relative z-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <h1 className="font-editorial text-5xl font-semibold leading-[0.96] tracking-[-0.04em] text-white sm:text-6xl lg:text-[72px]">
                  Live nights,
                  <br />
                  booked cleanly.
                </h1>

                <p className="max-w-md text-[15px] leading-relaxed text-white/80">
                  Concerts, theatre, sports, and conferences with real-time seat
                  counts, locked checkout totals, and instant pre-show
                  cancellations.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Button asChild variant="accent" size="lg" className="group">
                    <Link to="/register">
                      Create free account
                      <ArrowRight className="h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5" />
                    </Link>
                  </Button>
                  <Button asChild variant="outlineLight" size="lg">
                    <Link to="/login">Sign in</Link>
                  </Button>
                </div>
              </div>

              <div className="space-y-2.5 lg:col-span-5">
                <p className="text-xs font-medium text-white/75 lg:text-right">
                  {heroScene.caption}
                </p>
                <div
                  role="group"
                  aria-label="Preview venue atmosphere"
                  className="grid grid-cols-4 gap-2"
                >
                  {SCENES.map((scene) => {
                    const active = scene.id === heroScene.id;
                    return (
                      <button
                        key={scene.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setHeroSceneId(scene.id)}
                        className={cn(
                          'group overflow-hidden rounded-lg border text-left transition-all duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D1C]',
                          active
                            ? 'border-[#FF4D1C] ring-1 ring-[#FF4D1C]'
                            : 'border-white/20 opacity-75 hover:opacity-100'
                        )}
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden bg-[#111111]">
                          <img
                            src={scene.image}
                            alt={scene.label}
                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                          />
                        </div>
                        <div className="bg-[#111111]/85 px-2 py-1.5 backdrop-blur-xs">
                          <span className="block truncate text-[11px] font-medium text-white">
                            {scene.label}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Season Lineup Strip */}
        <section
          id="lineup"
          className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8"
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2 className="font-editorial text-2xl font-semibold tracking-[-0.03em] text-[#111111] sm:text-3xl">
              Four rooms on the calendar.
            </h2>
            <Link
              to="/login"
              className="group inline-flex items-center gap-1 text-sm font-medium text-[#111111] transition-colors hover:text-[#FF4D1C]"
            >
              Open live box office
              <ArrowUpRight className="h-4 w-4 transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SCENES.map((item) => (
              <Link
                key={item.id}
                to="/login"
                className="group flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#111111]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2 py-0.5 font-mono text-[11px] font-medium text-[#111111] tabular-nums">
                    {item.month} {item.day}
                  </span>
                </div>

                <div className="mt-3 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#75726B]">
                      {item.label}
                    </p>
                    <h3 className="mt-0.5 truncate text-[16px] font-semibold tracking-[-0.02em] text-[#111111] transition-colors group-hover:text-[#FF4D1C]">
                      {item.title}
                    </h3>
                    <p className="truncate text-xs text-[#575550]">
                      {item.venue}
                    </p>
                  </div>
                  <span className="shrink-0 pt-4 font-mono text-sm font-medium text-[#111111] tabular-nums">
                    {formatCurrency(item.price)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 3. Full-Bleed White Box Office Band */}
        <section
          id="passes"
          className="border-y border-[#E5E2D9] bg-white py-16 sm:py-24"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
            <div className="space-y-6 lg:col-span-5">
              <h2 className="font-editorial text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#111111] sm:text-4xl">
                Real-time seats.
                <br />
                Fixed prices.
              </h2>

              <ul className="divide-y divide-[#EAE7DF] border-y border-[#EAE7DF]">
                {GUARANTEES.map((item) => (
                  <li key={item.title} className="py-4">
                    <h3 className="text-sm font-semibold text-[#111111]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#575550]">
                      {item.body}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-5 pt-1 text-sm">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-1 font-medium text-[#111111] transition-colors hover:text-[#FF4D1C]"
                >
                  Create an account
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1 text-[#575550] transition-colors hover:text-[#111111]"
                >
                  Open Admin Studio
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div
                role="tablist"
                aria-label="Preview event category"
                className="inline-flex flex-wrap gap-1.5 rounded-lg border border-[#E5E2D9] bg-[#F7F6F2] p-1"
              >
                {SCENES.map((show) => {
                  const selected = show.id === passScene.id;
                  return (
                    <button
                      key={show.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setPassSceneId(show.id)}
                      className={cn(
                        'rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150',
                        selected
                          ? 'bg-[#111111] text-white'
                          : 'text-[#575550] hover:text-[#111111]'
                      )}
                    >
                      {show.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 overflow-hidden rounded-xl border border-[#E5E2D9] bg-white shadow-[0_18px_40px_-28px_rgba(17,17,17,0.22)]">
                <div className="flex items-stretch">
                  <div className="flex w-24 shrink-0 flex-col items-center justify-center bg-[#111111] px-3 py-6 text-center text-white">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-white/65">
                      {passScene.month}
                    </span>
                    <span className="mt-0.5 font-mono text-3xl font-semibold leading-none tabular-nums">
                      {passScene.day}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1 p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-xs text-[#75726B]">
                        {passScene.code}
                      </span>
                      <span className="shrink-0 font-mono text-xs font-medium text-[#15803D] tabular-nums">
                        {passScene.seats} seats left
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-[#111111]">
                      {passScene.title}
                    </h3>
                    <p className="mt-1 truncate text-sm text-[#575550]">
                      {passScene.venue} ·{' '}
                      <span className="font-mono text-xs tabular-nums">
                        {passScene.time}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#EAE7DF] bg-[#FAF9F6] px-5 py-4 sm:px-6">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Decrease preview tickets"
                      disabled={previewQty <= 1}
                      onClick={() => setPreviewQty((q) => Math.max(1, q - 1))}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#D8D4CA] bg-white text-[#111111] transition-colors hover:border-[#111111] active:scale-[0.97] disabled:opacity-35"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span
                      data-testid="preview-qty"
                      className="min-w-[4.75rem] whitespace-nowrap text-center font-mono text-xs font-medium text-[#111111] tabular-nums"
                    >
                      {previewQty} {previewQty === 1 ? 'ticket' : 'tickets'}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase preview tickets"
                      disabled={previewQty >= 6}
                      onClick={() => setPreviewQty((q) => Math.min(6, q + 1))}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#D8D4CA] bg-white text-[#111111] transition-colors hover:border-[#111111] active:scale-[0.97] disabled:opacity-35"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                    <p
                      data-testid="preview-total"
                      className="font-mono text-xl font-semibold text-[#111111] tabular-nums"
                    >
                      {formatCurrency(previewTotal)}
                    </p>
                    <Button asChild variant="accent" size="sm">
                      <Link to="/register">Reserve</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Minimal Editorial Footer */}
      <footer className="bg-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-12">
            <div className="sm:col-span-6">
              <Link
                to="/"
                className="font-editorial text-lg font-semibold tracking-[-0.03em] text-[#111111]"
              >
                StagePass
              </Link>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#575550]">
                Direct event ticketing for concerts, theatre, sports, and
                conferences.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:col-span-6 sm:justify-items-end">
              <div>
                <h3 className="text-xs font-semibold text-[#111111]">
                  Box Office
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#575550]">
                  <li>
                    <Link
                      to="/login"
                      className="transition-colors hover:text-[#111111]"
                    >
                      Upcoming Events
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/bookings"
                      className="transition-colors hover:text-[#111111]"
                    >
                      My Bookings
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/admin"
                      className="transition-colors hover:text-[#111111]"
                    >
                      Admin Studio
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-[#111111]">
                  Account
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#575550]">
                  <li>
                    <Link
                      to="/login"
                      className="transition-colors hover:text-[#111111]"
                    >
                      Sign in
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/register"
                      className="transition-colors hover:text-[#FF4D1C]"
                    >
                      Create account
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-[#E5E2D9] pt-6 text-xs text-[#75726B]">
            © 2026 StagePass. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
