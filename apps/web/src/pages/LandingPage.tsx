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
      {/* Frameless Studio Top Bar */}
      <header className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D1C]"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF4D1C]" />
          <span className="font-editorial text-xl font-bold tracking-[-0.03em] text-[#111111]">
            StagePass
          </span>
        </Link>

        <nav
          aria-label="Landing navigation"
          className="hidden items-center gap-7 text-sm font-medium text-[#57554F] md:flex"
        >
          <a href="#lineup" className="transition-colors hover:text-[#111111]">
            Lineup
          </a>
          <a href="#passes" className="transition-colors hover:text-[#111111]">
            Passes
          </a>
          <a
            href="#organizers"
            className="transition-colors hover:text-[#111111]"
          >
            Organizers
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <Button asChild variant="ghost" size="sm">
            <Link to="/login">Sign in</Link>
          </Button>
          <Button asChild size="sm">
            <Link to="/register">Get passes</Link>
          </Button>
        </div>
      </header>

      <main className="space-y-16 pb-16 sm:space-y-24 sm:pb-24">
        {/* 1. Framed Rounded Cinema Stage Hero */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative flex min-h-[580px] flex-col justify-between overflow-hidden rounded-[28px] bg-[#111111] p-6 text-white shadow-[0_30px_70px_-30px_rgba(17,17,17,0.45)] sm:min-h-[640px] sm:p-10 lg:p-12">
            {SCENES.map((scene) => (
              <img
                key={scene.id}
                src={scene.image}
                alt=""
                aria-hidden="true"
                className={cn(
                  'pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ease-out',
                  scene.id === heroScene.id ? 'opacity-78' : 'opacity-0'
                )}
              />
            ))}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-[#111111]/25"
            />

            {/* Top Floating Venue Tag */}
            <div className="relative z-10 flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111111]/55 px-3.5 py-1.5 text-xs font-medium text-white/90 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D1C]" />
                <span>{heroScene.caption}</span>
              </div>
              <span className="hidden font-mono text-xs text-white/70 sm:inline">
                {heroScene.code}
              </span>
            </div>

            {/* Bottom Editorial Headline + Interactive Venue Dock */}
            <div className="relative z-10 mt-20 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <h1 className="font-editorial text-5xl font-bold leading-[0.94] tracking-[-0.04em] text-white sm:text-6xl lg:text-[74px]">
                  Live nights,
                  <br />
                  booked in a beat.
                </h1>

                <p className="max-w-md text-base leading-relaxed text-white/80">
                  Reserve concerts, theatre, sports, and conferences with real
                  seat counts, locked checkout prices, and instant pre-show
                  cancellations.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Button asChild variant="accent" size="lg" className="group">
                    <Link to="/register">
                      Create free account
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Link>
                  </Button>
                  <Button asChild variant="outlineLight" size="lg">
                    <Link to="/login">Sign in</Link>
                  </Button>
                </div>
              </div>

              {/* Frosted Glass Scene Dock */}
              <div className="lg:col-span-5">
                <div
                  role="group"
                  aria-label="Preview venue atmosphere"
                  className="grid grid-cols-4 gap-2 rounded-2xl border border-white/15 bg-[#111111]/55 p-2 backdrop-blur-md"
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
                          'group overflow-hidden rounded-xl border text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D1C]',
                          active
                            ? 'border-[#FF4D1C] ring-1 ring-[#FF4D1C]'
                            : 'border-white/10 opacity-75 hover:opacity-100'
                        )}
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden bg-[#111111]">
                          <img
                            src={scene.image}
                            alt={scene.label}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="bg-[#111111]/85 px-2 py-1.5">
                          <span className="block truncate text-[11px] font-semibold text-white">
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

        {/* 2. Clean 4-Poster Lineup Strip */}
        <section
          id="lineup"
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-editorial text-3xl font-bold tracking-[-0.03em] text-[#111111] sm:text-4xl">
              Four ways to spend tonight.
            </h2>
            <Link
              to="/login"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] transition-colors hover:text-[#FF4D1C]"
            >
              Browse live box office
              <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SCENES.map((item) => (
              <Link
                key={item.id}
                to="/login"
                className="group flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#111111]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 font-mono text-[11px] font-medium text-[#111111] tabular-nums">
                    {item.month} {item.day}
                  </span>
                </div>

                <div className="mt-3.5 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#FF4D1C]">
                      {item.label}
                    </p>
                    <h3 className="mt-0.5 truncate font-editorial text-lg font-bold tracking-[-0.02em] text-[#111111] group-hover:text-[#FF4D1C] transition-colors">
                      {item.title}
                    </h3>
                    <p className="truncate text-xs text-[#57554F]">
                      {item.venue}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-sm font-medium text-[#111111] tabular-nums">
                    {formatCurrency(item.price)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 3. Interactive Pass Studio Card */}
        <section
          id="passes"
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 items-center gap-10 rounded-[28px] border border-[#E5E2D9] bg-white p-6 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-12">
            <div className="space-y-6 lg:col-span-5">
              <h2 className="font-editorial text-3xl font-bold leading-[1.02] tracking-[-0.03em] text-[#111111] sm:text-4xl">
                Pick your seats.
                <br />
                Lock your price.
              </h2>

              <ol className="divide-y divide-[#EFEDE7]">
                {[
                  {
                    num: '01',
                    title: 'Real-time room capacity',
                    body: 'Sold-out rooms and started events lock automatically — zero double-booked final rows.',
                  },
                  {
                    num: '02',
                    title: 'Fixed checkout receipt',
                    body: 'Your ticket price is saved on your pass at purchase, untouched if prices shift later.',
                  },
                  {
                    num: '03',
                    title: 'Cancel before doors open',
                    body: 'Plans change? Cancel any confirmed pass in one click and release seats right back.',
                  },
                ].map((step) => (
                  <li key={step.num} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                    <span className="font-mono text-xs font-medium text-[#FF4D1C] pt-0.5">
                      {step.num}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#111111]">
                        {step.title}
                      </h3>
                      <p className="mt-0.5 text-sm leading-relaxed text-[#57554F]">
                        {step.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Interactive Boarding Pass Tray */}
            <div className="rounded-2xl bg-[#F7F6F2] p-5 sm:p-6 lg:col-span-7">
              <div
                role="tablist"
                aria-label="Preview event category"
                className="flex flex-wrap gap-1.5"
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
                        'rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-150',
                        selected
                          ? 'bg-[#111111] text-white'
                          : 'bg-white text-[#57554F] hover:text-[#111111]'
                      )}
                    >
                      {show.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 overflow-hidden rounded-2xl border border-[#E5E2D9] bg-white shadow-[0_16px_40px_-24px_rgba(17,17,17,0.2)]">
                <div className="flex items-stretch">
                  <div className="flex w-24 shrink-0 flex-col items-center justify-center bg-[#FF4D1C] px-3 py-5 text-center text-white">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-white/80">
                      {passScene.month}
                    </span>
                    <span className="mt-0.5 font-editorial text-4xl font-bold leading-none tabular-nums">
                      {passScene.day}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1 p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-xs text-[#7A776F]">
                        {passScene.code}
                      </span>
                      <span className="shrink-0 font-mono text-xs font-medium text-[#15803D] tabular-nums">
                        {passScene.seats} seats left
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-editorial text-xl font-bold tracking-[-0.02em] text-[#111111]">
                      {passScene.title}
                    </h3>
                    <p className="mt-1 truncate text-sm text-[#57554F]">
                      {passScene.venue} · {passScene.time}
                    </p>
                  </div>
                </div>

                {/* Perforated Tear Line */}
                <div className="relative flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-[#DFDCD2] bg-[#FAF9F6] px-5 py-4">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-2.5 -top-2.5 h-5 w-5 rounded-full border border-[#E5E2D9] bg-[#F7F6F2]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-2.5 -top-2.5 h-5 w-5 rounded-full border border-[#E5E2D9] bg-[#F7F6F2]"
                  />

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Decrease preview tickets"
                      disabled={previewQty <= 1}
                      onClick={() => setPreviewQty((q) => Math.max(1, q - 1))}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8D4CA] bg-white text-[#111111] transition-colors hover:border-[#111111] disabled:opacity-35"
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
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8D4CA] bg-white text-[#111111] transition-colors hover:border-[#111111] disabled:opacity-35"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                    <p
                      data-testid="preview-total"
                      className="font-mono text-xl font-medium text-[#111111] tabular-nums"
                    >
                      {formatCurrency(previewTotal)}
                    </p>
                    <Button asChild size="sm">
                      <Link to="/register">Reserve</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Bold Dual Action Card — Organizers & Guests */}
        <section
          id="organizers"
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 divide-y divide-white/12 overflow-hidden rounded-[28px] bg-[#111111] text-white md:grid-cols-2 md:divide-x md:divide-y-0">
            <div className="flex flex-col justify-between gap-6 p-7 sm:p-10">
              <div>
                <p className="font-mono text-xs text-white/55">
                  Admin Studio
                </p>
                <h2 className="mt-2 font-editorial text-3xl font-bold tracking-[-0.03em] text-white">
                  Running a venue or tour?
                </h2>
                <p className="mt-2.5 max-w-md text-sm leading-relaxed text-white/70">
                  Publish shows with unique event codes, expand seat blocks
                  atomically with Add Seats, and keep booked events protected
                  from accidental deletion.
                </p>
              </div>
              <div>
                <Button asChild variant="outlineLight" size="md">
                  <Link to="/login">
                    Open Admin Studio
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 p-7 sm:p-10">
              <div>
                <p className="font-mono text-xs text-[#FF4D1C]">
                  Open Box Office
                </p>
                <h2 className="mt-2 font-editorial text-3xl font-bold tracking-[-0.03em] text-white">
                  Ready for the next show?
                </h2>
                <p className="mt-2.5 max-w-md text-sm leading-relaxed text-white/70">
                  Create your account in seconds to browse live upcoming events,
                  hold tickets, and manage every pass in one place.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button asChild variant="accent" size="md" className="group">
                  <Link to="/register">
                    Create account
                    <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </Link>
                </Button>
                <Button asChild variant="light" size="md">
                  <Link to="/login">Sign in</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Compact Studio Footer */}
      <footer className="border-t border-[#E5E2D9]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF4D1C]" />
            <span className="font-editorial text-lg font-bold tracking-[-0.03em] text-[#111111]">
              StagePass
            </span>
            <span className="text-xs text-[#7A776F]">
              © 2026 · Live Event Box Office
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#57554F]">
            <Link to="/login" className="transition-colors hover:text-[#111111]">
              Upcoming Events
            </Link>
            <Link
              to="/bookings"
              className="transition-colors hover:text-[#111111]"
            >
              My Bookings
            </Link>
            <Link to="/admin" className="transition-colors hover:text-[#111111]">
              Admin Studio
            </Link>
            <Link
              to="/register"
              className="transition-colors hover:text-[#FF4D1C]"
            >
              Create account
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
