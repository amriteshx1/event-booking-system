import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Lock,
  Minus,
  Plus,
  RotateCcw,
} from 'lucide-react';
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

  // Stageshow Bento interactive states
  const [demoCancelled, setDemoCancelled] = React.useState<boolean>(false);
  const [demoRoomSoldOut, setDemoRoomSoldOut] = React.useState<boolean>(false);
  const [demoAdminSeats, setDemoAdminSeats] = React.useState<number>(120);

  const heroScene = SCENES.find((s) => s.id === heroSceneId) ?? SCENES[0]!;
  const passScene = SCENES.find((s) => s.id === passSceneId) ?? SCENES[0]!;
  const previewTotal =
    (Math.round(passScene.price * 100) * previewQty) / 100;

  const cancelDemoVenueSeats = demoCancelled ? 80 : 78;
  const capacityRemaining = demoRoomSoldOut ? 0 : 2;
  const capacityFilledPct = demoRoomSoldOut ? 100 : 96;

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
                  'pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300 ease-out',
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
                <p
                  key={heroScene.id}
                  className="animate-text-swap truncate text-xs font-medium text-white/75 lg:text-right"
                >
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
                          'group overflow-hidden rounded-lg border text-left transition-all duration-150 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D1C]',
                          active
                            ? 'border-[#FF4D1C] ring-1 ring-[#FF4D1C]'
                            : 'border-white/20 opacity-75 hover:opacity-100'
                        )}
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden bg-[#111111]">
                          <img
                            src={scene.image}
                            alt={scene.label}
                            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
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
                className="group flex min-w-0 flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#111111]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2 py-0.5 font-mono text-[11px] font-medium text-[#111111] tabular-nums">
                    {item.month} {item.day}
                  </span>
                </div>

                <div className="mt-3 flex min-w-0 items-start justify-between gap-3">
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

        {/* 3. Stageshow Interactive Box Office Bento Grid */}
        <section
          id="passes"
          className="border-y border-[#E5E2D9] bg-white py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-editorial text-3xl font-semibold tracking-[-0.03em] text-[#111111] sm:text-4xl">
                  Built like a real box office.
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#575550]">
                  Try the live seat controls below — exact totals, atomic seat
                  locks, one-click pre-show cancellations, and protected admin
                  inventory.
                </p>
              </div>
              <Link
                to="/login"
                className="group inline-flex shrink-0 items-center gap-1 text-sm font-medium text-[#111111] transition-colors hover:text-[#FF4D1C]"
              >
                Open Admin Studio
                <ArrowUpRight className="h-4 w-4 transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
              {/* Bento Tile 1 (7 cols): Interactive Checkout Pass with Border Beam */}
              <div className="bento-surface flex flex-col justify-between rounded-xl border border-[#E5E2D9] bg-[#FAF9F6] p-5 sm:p-6 lg:col-span-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold tracking-[-0.02em] text-[#111111]">
                      Locked checkout total
                    </h3>
                    <p className="mt-0.5 text-xs text-[#575550]">
                      Unit price is captured on your booking record and stays
                      fixed even if event pricing updates later.
                    </p>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Preview event category"
                    className="inline-flex flex-wrap gap-1 rounded-lg border border-[#E5E2D9] bg-white p-1"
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
                            'rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150',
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
                </div>

                <div className="border-beam-shell mt-5">
                  <div className="overflow-hidden rounded-[13px] bg-white">
                    <div className="flex items-stretch">
                      <div className="flex w-22 shrink-0 flex-col items-center justify-center bg-[#111111] px-3 py-5 text-center text-white">
                        <span
                          key={`m-${passScene.id}`}
                          className="animate-text-swap font-mono text-[10px] tracking-[0.14em] text-white/65"
                        >
                          {passScene.month}
                        </span>
                        <span
                          key={`d-${passScene.id}`}
                          className="animate-number-pop mt-0.5 font-mono text-3xl font-semibold leading-none tabular-nums"
                        >
                          {passScene.day}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1 p-4 sm:p-5">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            key={`c-${passScene.id}`}
                            className="animate-text-swap truncate font-mono text-[11px] text-[#75726B]"
                          >
                            {passScene.code}
                          </span>
                          <span
                            key={`s-${passScene.id}`}
                            className="animate-number-pop shrink-0 font-mono text-[11px] font-medium text-[#15803D] tabular-nums"
                          >
                            {passScene.seats} seats left
                          </span>
                        </div>
                        <h4
                          key={`t-${passScene.id}`}
                          className="animate-text-swap mt-1 truncate text-lg font-semibold tracking-[-0.02em] text-[#111111]"
                        >
                          {passScene.title}
                        </h4>
                        <p className="mt-0.5 truncate text-xs text-[#575550]">
                          {passScene.venue} ·{' '}
                          <span className="font-mono tabular-nums">
                            {passScene.time}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EAE7DF] bg-[#FAF9F6] px-4 py-3.5 sm:px-5">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          aria-label="Decrease preview tickets"
                          disabled={previewQty <= 1}
                          onClick={() =>
                            setPreviewQty((q) => Math.max(1, q - 1))
                          }
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#D8D4CA] bg-white text-[#111111] transition-colors hover:border-[#111111] active:scale-[0.97] disabled:opacity-35"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span
                          key={previewQty}
                          data-testid="preview-qty"
                          className="animate-number-pop min-w-[4.75rem] whitespace-nowrap text-center font-mono text-xs font-medium text-[#111111] tabular-nums"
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
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#D8D4CA] bg-white text-[#111111] transition-colors hover:border-[#111111] active:scale-[0.97] disabled:opacity-35"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-3.5">
                        <p
                          key={previewTotal}
                          data-testid="preview-total"
                          className="animate-number-pop font-mono text-xl font-semibold text-[#111111] tabular-nums"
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

              {/* Bento Tile 2 (5 cols): Interactive Pre-Show Cancellation */}
              <div className="bento-surface flex flex-col justify-between rounded-xl border border-[#E5E2D9] bg-[#FAF9F6] p-5 sm:p-6 lg:col-span-5">
                <div>
                  <h3 className="text-base font-semibold tracking-[-0.02em] text-[#111111]">
                    Pre-show cancellation
                  </h3>
                  <p className="mt-0.5 text-xs text-[#575550]">
                    Cancel any confirmed pass before start time to return its
                    seats straight back to the venue.
                  </p>
                </div>

                <div
                  className={cn(
                    'mt-5 rounded-xl border border-[#E5E2D9] bg-white p-4 transition-opacity duration-200',
                    demoCancelled && 'bg-[#FAF9F6]'
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-mono text-[11px] text-[#75726B]">
                      SPRT-2027-01 · 2 tickets
                    </span>
                    <span
                      key={demoCancelled ? 'cancelled' : 'confirmed'}
                      data-testid="cancel-demo-status"
                      className={cn(
                        'animate-text-swap shrink-0 rounded-md px-2 py-0.5 text-[11px] font-medium',
                        demoCancelled
                          ? 'bg-[#F3F1EB] text-[#75726B]'
                          : 'bg-[#DCFCE7] text-[#166534]'
                      )}
                    >
                      {demoCancelled ? 'Cancelled' : 'Confirmed'}
                    </span>
                  </div>

                  <p className="mt-1.5 truncate text-sm font-semibold text-[#111111]">
                    City Championship Finals
                  </p>
                  <p className="mt-0.5 truncate text-xs text-[#575550]">
                    National Sports Stadium ·{' '}
                    <span className="font-mono tabular-nums">$90.00</span>
                  </p>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#EAE7DF] pt-3">
                    <div className="text-xs text-[#575550]">
                      Venue pool:{' '}
                      <span
                        key={cancelDemoVenueSeats}
                        data-testid="cancel-demo-seats"
                        className="animate-number-pop inline-block font-mono font-semibold text-[#111111] tabular-nums"
                      >
                        {cancelDemoVenueSeats} seats
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setDemoCancelled((c) => !c)}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors duration-150 active:scale-[0.98]',
                        demoCancelled
                          ? 'border-[#D8D4CA] bg-white text-[#111111] hover:border-[#111111]'
                          : 'border-[#FECACA] bg-white text-[#B91C1C] hover:bg-[#FEF2F2]'
                      )}
                    >
                      {demoCancelled ? (
                        <>
                          <RotateCcw className="h-3 w-3" />
                          Restore demo
                        </>
                      ) : (
                        'Cancel pass'
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Bento Tile 3 (6 cols): Real-Time Capacity Guard */}
              <div className="bento-surface flex flex-col justify-between rounded-xl border border-[#E5E2D9] bg-[#FAF9F6] p-5 sm:p-6 lg:col-span-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold tracking-[-0.02em] text-[#111111]">
                      Zero double-booked final rows
                    </h3>
                    <p className="mt-0.5 text-xs text-[#575550]">
                      Row-level database locks serialize concurrent checkouts
                      and disable booking the instant a room hits zero.
                    </p>
                  </div>
                  <span
                    key={demoRoomSoldOut ? 'sold' : 'open'}
                    data-testid="capacity-demo-badge"
                    className={cn(
                      'animate-text-swap shrink-0 rounded-md px-2 py-0.5 font-mono text-[11px] font-medium tabular-nums',
                      demoRoomSoldOut
                        ? 'bg-[#FEE2E2] text-[#B91C1C]'
                        : 'bg-[#FEF3C7] text-[#92400E]'
                    )}
                  >
                    {demoRoomSoldOut ? 'Sold Out' : `${capacityRemaining} left`}
                  </span>
                </div>

                <div className="mt-5 rounded-xl border border-[#E5E2D9] bg-white p-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="truncate font-medium text-[#111111]">
                      Acoustic Unplugged Evening · Harbor Pavilion
                    </span>
                    <span
                      key={capacityRemaining}
                      data-testid="capacity-demo-count"
                      className="animate-number-pop shrink-0 font-mono text-[#575550] tabular-nums"
                    >
                      {50 - capacityRemaining}/50 booked
                    </span>
                  </div>

                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#EFEDE7]">
                    <div
                      className={cn(
                        'h-full rounded-full transition-all duration-250 ease-out',
                        demoRoomSoldOut ? 'bg-[#DC2626]' : 'bg-[#111111]'
                      )}
                      style={{ width: `${capacityFilledPct}%` }}
                    />
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setDemoRoomSoldOut((v) => !v)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8D4CA] bg-white px-3 py-1.5 text-xs font-medium text-[#111111] transition-colors hover:border-[#111111] active:scale-[0.98]"
                    >
                      {demoRoomSoldOut ? (
                        <>
                          <RotateCcw className="h-3 w-3" />
                          Reset room
                        </>
                      ) : (
                        'Hold last 2 seats'
                      )}
                    </button>

                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150',
                        demoRoomSoldOut
                          ? 'border border-[#E5E2D9] bg-[#FAF9F6] text-[#86837C]'
                          : 'bg-[#FF4D1C] text-white'
                      )}
                    >
                      {demoRoomSoldOut ? (
                        <>
                          <Lock className="h-3 w-3" />
                          Booking locked
                        </>
                      ) : (
                        <>
                          <Check className="h-3 w-3" />
                          Book open
                        </>
                      )}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bento Tile 4 (6 cols): Admin Studio Atomic Seat Blocks */}
              <div className="bento-surface flex flex-col justify-between rounded-xl border border-[#E5E2D9] bg-[#FAF9F6] p-5 sm:p-6 lg:col-span-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold tracking-[-0.02em] text-[#111111]">
                      Protected organizer inventory
                    </h3>
                    <p className="mt-0.5 text-xs text-[#575550]">
                      Release extra seat blocks atomically without touching live
                      bookings, and block deletion on booked events.
                    </p>
                  </div>
                  {demoAdminSeats > 120 && (
                    <button
                      type="button"
                      onClick={() => setDemoAdminSeats(120)}
                      className="shrink-0 text-xs font-medium text-[#75726B] transition-colors hover:text-[#111111]"
                    >
                      Reset
                    </button>
                  )}
                </div>

                <div className="mt-5 divide-y divide-[#EAE7DF] overflow-hidden rounded-xl border border-[#E5E2D9] bg-white">
                  <div className="flex items-center justify-between gap-3 px-4 py-3">
                    <div className="min-w-0">
                      <p className="truncate font-mono text-[11px] text-[#75726B]">
                        CONC-2027-01
                      </p>
                      <p className="truncate text-sm font-medium text-[#111111]">
                        Midnight Echoes Live
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <span
                        key={demoAdminSeats}
                        data-testid="admin-demo-seats"
                        className="animate-number-pop font-mono text-sm font-semibold text-[#111111] tabular-nums"
                      >
                        {demoAdminSeats} seats
                      </span>
                      <button
                        type="button"
                        onClick={() => setDemoAdminSeats((s) => s + 50)}
                        className="rounded-lg border border-[#D8D4CA] bg-white px-2.5 py-1 font-mono text-xs font-medium text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white active:scale-[0.97]"
                      >
                        +50 seats
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 bg-[#FAF9F6]/60 px-4 py-3">
                    <div className="min-w-0">
                      <p className="truncate font-mono text-[11px] text-[#75726B]">
                        SPRT-2027-01
                      </p>
                      <p className="truncate text-sm font-medium text-[#111111]">
                        City Championship Finals
                      </p>
                    </div>
                    <span className="shrink-0 rounded-md border border-[#E5E2D9] bg-white px-2 py-0.5 font-mono text-[11px] text-[#575550]">
                      Delete guard · active orders
                    </span>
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
