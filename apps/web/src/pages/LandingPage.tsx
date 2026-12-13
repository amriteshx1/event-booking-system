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
    <div className="min-h-screen bg-[#FAF9F6] text-[#09090B]">
      {/* 1. Interactive Full-Bleed Cinema Hero */}
      <section className="relative flex min-h-svh flex-col justify-between overflow-hidden bg-[#09090B] text-white">
        {SCENES.map((scene) => (
          <img
            key={scene.id}
            src={scene.image}
            alt=""
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ease-out',
              scene.id === heroScene.id ? 'opacity-72' : 'opacity-0'
            )}
          />
        ))}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/45 to-[#09090B]/35"
        />

        {/* Minimal Floating Header */}
        <header className="relative z-20 mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link
            to="/"
            className="rounded font-editorial text-2xl tracking-[-0.01em] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            StagePass
          </Link>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="px-3 py-2 text-sm font-medium text-white/85 transition-colors hover:text-white"
            >
              Sign in
            </Link>
            <Button asChild variant="light" size="sm">
              <Link to="/register">Get passes</Link>
            </Button>
          </div>
        </header>

        {/* Bottom-Anchored Editorial Headline + Interactive Scene Switcher */}
        <div className="relative z-20 mx-auto w-full max-w-6xl px-5 pb-10 pt-24 sm:px-8 sm:pb-14">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <h1 className="font-editorial text-5xl font-normal leading-[0.94] tracking-[-0.02em] text-white sm:text-7xl lg:text-[84px]">
                Every room worth
                <br />
                being <span className="italic text-[#E4E4DC]">in.</span>
              </h1>

              <p className="max-w-md text-base leading-relaxed text-white/78">
                Book concerts, theatre, sports, and conferences with real-time
                seat counts, locked admission prices, and instant pre-show
                cancellations.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button asChild variant="light" size="lg" className="group">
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

            {/* Interactive Venue Reel Switcher */}
            <div className="lg:col-span-5">
              <div className="space-y-3">
                <p className="text-xs text-white/65">{heroScene.caption}</p>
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
                          'group relative overflow-hidden rounded-xl border text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white',
                          active
                            ? 'border-white ring-1 ring-white/40'
                            : 'border-white/20 opacity-70 hover:opacity-100'
                        )}
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden bg-[#09090B]">
                          <img
                            src={scene.image}
                            alt={scene.label}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="bg-[#09090B]/80 px-2 py-1.5 backdrop-blur-xs">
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
        </div>
      </section>

      {/* 2. Magazine Editorial Spread — Venue Gallery + Interactive Pass */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Asymmetric Photographic Collage */}
          <div className="grid grid-cols-12 gap-4 lg:col-span-7">
            <Link
              to="/login"
              className="group col-span-12 overflow-hidden rounded-2xl bg-[#09090B] sm:col-span-7"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <img
                  src="/images/theatre.jpg"
                  alt="Theatre stage"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/80 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white">
                  <div>
                    <p className="font-editorial text-2xl">Theatre & Stage</p>
                    <p className="text-xs text-white/75">
                      Premieres & repertory nights
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/80 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </div>
            </Link>

            <div className="col-span-12 flex flex-col gap-4 sm:col-span-5">
              <Link
                to="/login"
                className="group relative flex-1 overflow-hidden rounded-2xl bg-[#09090B]"
              >
                <div className="relative aspect-[4/3] h-full w-full overflow-hidden">
                  <img
                    src="/images/conference.jpg"
                    alt="Conference auditorium"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/80 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <p className="font-editorial text-xl">Conferences</p>
                    <p className="text-xs text-white/75">
                      Summits & design talks
                    </p>
                  </div>
                </div>
              </Link>

              <Link
                to="/login"
                className="group relative flex-1 overflow-hidden rounded-2xl bg-[#09090B]"
              >
                <div className="relative aspect-[4/3] h-full w-full overflow-hidden">
                  <img
                    src="/images/sports.jpg"
                    alt="Stadium under floodlights"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/80 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <p className="font-editorial text-xl">Sports</p>
                    <p className="text-xs text-white/75">
                      Finals under floodlights
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          </div>

          {/* Right Editorial Copy + Tactile Pass Stub */}
          <div className="space-y-7 lg:col-span-5 lg:sticky lg:top-10">
            <div className="space-y-3">
              <h2 className="font-editorial text-4xl font-normal leading-[1.02] tracking-[-0.02em] text-[#09090B] sm:text-5xl">
                Hold your seat <span className="italic text-[#52525B]">in</span>{' '}
                seconds.
              </h2>
              <p className="text-sm leading-relaxed text-[#52525B] sm:text-base">
                Search by venue, date, or budget. Your seat locks the moment you
                confirm, your admission price stays fixed on your pass, and you
                can cancel right up until the show begins.
              </p>
            </div>

            {/* Interactive Physical Ticket Stub */}
            <div className="space-y-3">
              <div
                role="tablist"
                aria-label="Preview event category"
                className="inline-flex flex-wrap gap-1.5"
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
                        'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                        selected
                          ? 'border-[#09090B] bg-[#09090B] text-white'
                          : 'border-[#E5E5E0] bg-white text-[#52525B] hover:border-[#09090B] hover:text-[#09090B]'
                      )}
                    >
                      {show.label}
                    </button>
                  );
                })}
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#E5E5E0] bg-white shadow-[0_14px_36px_-22px_rgba(9,9,11,0.18)]">
                <div className="flex items-stretch">
                  <div className="flex w-20 shrink-0 flex-col items-center justify-center bg-[#09090B] px-2 py-4 text-center text-white">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-white/60">
                      {passScene.month}
                    </span>
                    <span className="mt-0.5 font-editorial text-3xl leading-none tabular-nums">
                      {passScene.day}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-[11px] text-[#71717A]">
                        {passScene.code}
                      </span>
                      <span className="shrink-0 font-mono text-[11px] font-medium text-[#15803D] tabular-nums">
                        {passScene.seats} seats
                      </span>
                    </div>
                    <h3 className="mt-1 text-base font-semibold leading-snug text-[#09090B]">
                      {passScene.title}
                    </h3>
                    <p className="mt-0.5 truncate text-xs text-[#52525B]">
                      {passScene.venue} · {passScene.time}
                    </p>
                  </div>
                </div>

                {/* Perforated Seam */}
                <div className="relative flex items-center justify-between gap-3 border-t border-dashed border-[#DCDCD5] bg-[#FAF9F6] px-4 py-3.5">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-2.5 -top-2.5 h-5 w-5 rounded-full border border-[#E5E5E0] bg-[#FAF9F6]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-2.5 -top-2.5 h-5 w-5 rounded-full border border-[#E5E5E0] bg-[#FAF9F6]"
                  />

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Decrease preview tickets"
                      disabled={previewQty <= 1}
                      onClick={() => setPreviewQty((q) => Math.max(1, q - 1))}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D6D5CE] bg-white text-[#09090B] transition-colors hover:border-[#09090B] disabled:opacity-35"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span
                      data-testid="preview-qty"
                      className="min-w-[4.75rem] whitespace-nowrap text-center font-mono text-xs font-medium text-[#09090B] tabular-nums"
                    >
                      {previewQty} {previewQty === 1 ? 'ticket' : 'tickets'}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase preview tickets"
                      disabled={previewQty >= 6}
                      onClick={() => setPreviewQty((q) => Math.min(6, q + 1))}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D6D5CE] bg-white text-[#09090B] transition-colors hover:border-[#09090B] disabled:opacity-35"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <p
                    data-testid="preview-total"
                    className="font-mono text-lg font-semibold text-[#09090B] tabular-nums"
                  >
                    {formatCurrency(previewTotal)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Crisp Two-Column Editorial Split — Guests vs. Organizers */}
      <section className="border-y border-[#E5E5E0] bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-[#E5E5E0] md:grid-cols-2 md:divide-x md:divide-y-0">
          <div className="px-5 py-14 sm:px-10 sm:py-20">
            <p className="text-xs font-medium text-[#71717A]">For guests</p>
            <h2 className="mt-2 font-editorial text-3xl font-normal tracking-[-0.015em] text-[#09090B] sm:text-4xl">
              Fair seats, clear receipts.
            </h2>
            <ul className="mt-6 space-y-3.5 text-sm leading-relaxed text-[#52525B]">
              <li>
                <strong className="font-medium text-[#09090B]">
                  Live availability —
                </strong>{' '}
                Sold-out rooms and started events lock automatically so you
                never chase phantom tickets.
              </li>
              <li>
                <strong className="font-medium text-[#09090B]">
                  Locked pricing —
                </strong>{' '}
                Your pass records the exact ticket price at booking, even if the
                box office adjusts prices later.
              </li>
              <li>
                <strong className="font-medium text-[#09090B]">
                  One-click cancellation —
                </strong>{' '}
                Cancel any confirmed pass before the show starts and return
                those seats straight back to the room.
              </li>
            </ul>
          </div>

          <div className="px-5 py-14 sm:px-10 sm:py-20">
            <p className="text-xs font-medium text-[#71717A]">
              For venues & promoters
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-normal tracking-[-0.015em] text-[#09090B] sm:text-4xl">
              Box-office control, minus the noise.
            </h2>
            <ul className="mt-6 space-y-3.5 text-sm leading-relaxed text-[#52525B]">
              <li>
                <strong className="font-medium text-[#09090B]">
                  Structured event codes —
                </strong>{' '}
                Every listing carries a unique event code with full schedule,
                venue, and category details.
              </li>
              <li>
                <strong className="font-medium text-[#09090B]">
                  Expand capacity anytime —
                </strong>{' '}
                Release extra ticket blocks cleanly through Admin Studio without
                disturbing active bookings.
              </li>
              <li>
                <strong className="font-medium text-[#09090B]">
                  Protected history —
                </strong>{' '}
                Events with existing guest bookings cannot be accidentally
                deleted, keeping records intact.
              </li>
            </ul>
            <div className="mt-7">
              <Link
                to="/login"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#09090B] underline underline-offset-4 hover:text-[#52525B]"
              >
                Open Admin Studio
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Compact, Refined Editorial Footer */}
      <footer className="bg-[#FAF9F6]">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-[#E5E5E0] pb-12 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-editorial text-4xl font-normal tracking-[-0.02em] text-[#09090B] sm:text-5xl">
                See you at the <span className="italic text-[#52525B]">doors.</span>
              </h2>
              <p className="mt-2 text-sm text-[#52525B]">
                Sign in to browse upcoming shows or create your account in
                seconds.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="md">
                <Link to="/register">Create account</Link>
              </Button>
              <Button asChild variant="outline" size="md">
                <Link to="/login">Sign in</Link>
              </Button>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-8 sm:flex-row sm:items-start">
            <div className="space-y-2">
              <Link
                to="/"
                className="inline-block font-editorial text-2xl text-[#09090B]"
              >
                StagePass
              </Link>
              <p className="max-w-xs text-xs leading-relaxed text-[#71717A]">
                Live event ticketing for concerts, conferences, sports, and
                theatre.
              </p>
            </div>

            <div className="flex flex-wrap gap-12 text-sm">
              <div className="space-y-2.5">
                <p className="text-xs font-medium text-[#71717A]">Box Office</p>
                <ul className="space-y-2 text-[#27272A]">
                  <li>
                    <Link to="/login" className="hover:underline underline-offset-4">
                      Upcoming Events
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/bookings"
                      className="hover:underline underline-offset-4"
                    >
                      My Bookings
                    </Link>
                  </li>
                  <li>
                    <Link to="/admin" className="hover:underline underline-offset-4">
                      Admin Studio
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-medium text-[#71717A]">Account</p>
                <ul className="space-y-2 text-[#27272A]">
                  <li>
                    <Link to="/login" className="hover:underline underline-offset-4">
                      Sign in
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/register"
                      className="hover:underline underline-offset-4"
                    >
                      Create account
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[#E5E5E0] pt-6 text-xs text-[#71717A] sm:flex-row sm:items-center">
            <span>© 2026 StagePass</span>
            <span>Concerts, Conferences, Sports & Theatre</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
