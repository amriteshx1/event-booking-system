import {
  ArrowRight,
  ArrowUpRight,
  Minus,
  Plus,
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
  image: string;
  month: string;
  day: string;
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
    image: '/images/concert.jpg',
    month: 'DEC',
    day: '27',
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
    image: '/images/conference.jpg',
    month: 'JAN',
    day: '02',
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
    image: '/images/sports.jpg',
    month: 'DEC',
    day: '22',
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
    image: '/images/theatre.jpg',
    month: 'JAN',
    day: '11',
    time: '6:00 PM',
    price: 62.0,
    seats: 45,
  },
];

const ROOMS_GALLERY = [
  {
    title: 'Concerts',
    kicker: '01 · SOUND & STAGE',
    subtitle: 'Acoustic halls, symphonies, and late-night live sets.',
    image: '/images/concert.jpg',
    span: 'md:col-span-7',
    aspect: 'aspect-[16/10]',
  },
  {
    title: 'Theatre',
    kicker: '02 · CURTAIN UP',
    subtitle: 'Opening-night premieres, plays, and intimate stage works.',
    image: '/images/theatre.jpg',
    span: 'md:col-span-5',
    aspect: 'aspect-[16/10] md:aspect-auto md:h-full',
  },
  {
    title: 'Conferences',
    kicker: '03 · IDEAS LIVE',
    subtitle: 'Engineering summits, design symposiums, and workshops.',
    image: '/images/conference.jpg',
    span: 'md:col-span-5',
    aspect: 'aspect-[16/10] md:aspect-auto md:h-full',
  },
  {
    title: 'Sports',
    kicker: '04 · UNDER LIGHTS',
    subtitle: 'Championship finals, stadium nights, and seasonal fixtures.',
    image: '/images/sports.jpg',
    span: 'md:col-span-7',
    aspect: 'aspect-[16/10]',
  },
];

const FAQS = [
  {
    q: 'What happens if two people book the final seats at the exact same moment?',
    a: 'Every booking executes inside a PostgreSQL transaction with a row-level lock on the event. Requests serialize cleanly: the first reservation claims the seats, and any request exceeding remaining inventory is rejected with a clear conflict response — seats can never go negative.',
  },
  {
    q: 'Can I cancel a booking after purchasing tickets?',
    a: 'Yes. Open My Bookings and cancel any confirmed reservation any time before the event starts. Your seats are returned immediately to live availability, and each booking can only be cancelled once.',
  },
  {
    q: 'What if an organizer changes the ticket price after I book?',
    a: 'Your booking permanently snapshots the unit price and exact total at the time of checkout. Subsequent organizer price updates only apply to future bookings.',
  },
  {
    q: 'How do organizers expand capacity or manage existing events?',
    a: 'Admins manage events in Admin Studio: initial capacity is set on creation, additional seats are released atomically via Add Seats, details can be updated anytime, and events with existing bookings are protected from accidental deletion.',
  },
];

export function LandingPage() {
  const [activeId, setActiveId] = React.useState<string>('concert');
  const [previewQty, setPreviewQty] = React.useState<number>(2);
  const [openFaqIndex, setOpenFaqIndex] = React.useState<number | null>(0);

  const activeShow =
    PREVIEW_SHOWS.find((s) => s.id === activeId) ?? PREVIEW_SHOWS[0]!;
  const previewTotal =
    (Math.round(activeShow.price * 100) * previewQty) / 100;

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#09090B]">
      {/* 1. Full-Bleed Cinematic Hero */}
      <section className="relative flex min-h-svh flex-col justify-between overflow-hidden bg-[#09090B] text-white">
        <img
          src="/images/concert.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/50 to-[#09090B]/40"
        />

        {/* Floating Minimal Navigation */}
        <header className="relative z-20 mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link
            to="/"
            className="rounded font-editorial text-2xl tracking-[-0.01em] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            StagePass
          </Link>

          <nav
            aria-label="Landing navigation"
            className="hidden items-center gap-8 text-sm text-white/75 md:flex"
          >
            <a href="#rooms" className="transition-colors hover:text-white">
              Program
            </a>
            <a href="#platform" className="transition-colors hover:text-white">
              Architecture
            </a>
            <a
              href="#organizers"
              className="transition-colors hover:text-white"
            >
              Organizers
            </a>
            <a href="#faq" className="transition-colors hover:text-white">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="px-3 py-2 text-sm font-medium text-white/85 transition-colors hover:text-white"
            >
              Sign in
            </Link>
            <Button asChild variant="light" size="sm">
              <Link to="/register">Join StagePass</Link>
            </Button>
          </div>
        </header>

        {/* Bottom-Anchored Editorial Hero Content */}
        <div className="relative z-20 mx-auto w-full max-w-6xl px-5 pb-12 pt-24 sm:px-8 sm:pb-16 lg:pt-32">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <h1 className="font-editorial text-5xl font-normal leading-[0.94] tracking-[-0.02em] text-white sm:text-7xl lg:text-[86px]">
                Every live room,
                <br />
                <span className="italic text-[#E4E4DC]">one</span> box office.
              </h1>
            </div>

            <div className="space-y-6 lg:col-span-5 lg:pb-2">
              <p className="max-w-md text-base leading-relaxed text-white/78">
                Concerts, conferences, sports, and theatre — reserved with live
                seat counts, locked-in pricing, and instant cancellations before
                the lights go down.
              </p>

              <div className="flex flex-wrap items-center gap-3">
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
          </div>

          <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/15 pt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-white/55 sm:flex-row sm:items-center">
            <span>Concerts · Conferences · Sports · Theatre</span>
            <span>Real-time inventory · Atomic seat locking</span>
          </div>
        </div>
      </section>

      {/* 2. Photographic Program Gallery */}
      <section
        id="rooms"
        className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5E5E0] pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#71717A]">
              Curated Program
            </p>
            <h2 className="mt-2 font-editorial text-4xl font-normal leading-[1.04] tracking-[-0.015em] text-[#09090B] sm:text-5xl">
              Four rooms, <span className="italic text-[#52525B]">curated</span>{' '}
              for tonight.
            </h2>
          </div>
          <Link
            to="/login"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#09090B] underline-offset-4 hover:underline"
          >
            Enter the box office
            <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-12">
          {ROOMS_GALLERY.map((room) => (
            <Link
              key={room.title}
              to="/login"
              className={cn(
                'group relative block overflow-hidden rounded-2xl bg-[#09090B]',
                room.span,
                room.aspect
              )}
            >
              <img
                src={room.image}
                alt={room.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/20 to-transparent" />
              <div className="absolute left-6 top-5 font-mono text-[10px] tracking-[0.18em] text-white/70">
                {room.kicker}
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                <div>
                  <h3 className="font-editorial text-3xl font-normal text-white">
                    {room.title}
                  </h3>
                  <p className="mt-1 text-sm text-white/75">{room.subtitle}</p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-xs transition-all duration-200 group-hover:border-white group-hover:bg-white group-hover:text-[#09090B]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Architectural Editorial Bento Grid */}
      <section
        id="platform"
        className="border-y border-[#E5E5E0] bg-white py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 pb-10 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#71717A]">
                Box Office Architecture
              </p>
              <h2 className="mt-2 font-editorial text-4xl font-normal leading-[1.04] tracking-[-0.015em] text-[#09090B] sm:text-5xl">
                Built for nights that sell out in{' '}
                <span className="italic text-[#52525B]">seconds.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#52525B]">
              Real transactional guarantees under the hood — no stale counts, no
              floating-point rounding errors, no double-booked final rows.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Bento Tile 1 (7 cols) — Atomic Row-Level Locking */}
            <div className="flex flex-col justify-between rounded-2xl bg-[#09090B] p-6 text-white sm:p-8 lg:col-span-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
                    01 · Concurrency Control
                  </p>
                  <h3 className="mt-2 font-editorial text-3xl font-normal text-white">
                    Zero overbooking under load.
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-white/70">
                    Parallel requests for the last remaining seats serialize
                    inside a single PostgreSQL row lock so capacity stays exact.
                  </p>
                </div>
              </div>

              {/* Real Transaction Trace Specimen */}
              <div className="mt-7 overflow-hidden rounded-xl border border-white/12 bg-[#111114] font-mono text-xs">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-[10px] tracking-[0.14em] text-white/50">
                  <span>TX · POST /API/EVENTS/:ID/BOOK</span>
                  <span className="text-[#86EFAC]">SERIALIZED LOCK</span>
                </div>
                <div className="divide-y divide-white/8 text-[11px]">
                  <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
                    <span className="text-white/85">
                      SELECT seats FROM events FOR UPDATE
                    </span>
                    <span className="text-white/50 tabular-nums">
                      5 seats left
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
                    <span className="text-white">
                      Req #1 · 2 tickets → <span className="text-[#86EFAC]">201 Confirmed</span>
                    </span>
                    <span className="text-white/60 tabular-nums">5 → 3</span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
                    <span className="text-white">
                      Req #2 · 2 tickets → <span className="text-[#86EFAC]">201 Confirmed</span>
                    </span>
                    <span className="text-white/60 tabular-nums">3 → 1</span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
                    <span className="text-white/70">
                      Req #3 · 2 tickets → <span className="text-[#FCA5A5]">409 Insufficient Seats</span>
                    </span>
                    <span className="text-white/50 tabular-nums">1 intact</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bento Tile 2 (5 cols) — Multi-Axis Discovery */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E5E5E0] bg-[#FAF9F6] p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#71717A]">
                  02 · Precision Search
                </p>
                <h3 className="mt-2 font-editorial text-3xl font-normal text-[#09090B]">
                  Filter five ways at once.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                  Combine event name, venue, category, date window, and price
                  bounds in one instant query.
                </p>
              </div>

              <div className="mt-7 space-y-3 rounded-xl border border-[#E5E5E0] bg-white p-4">
                <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                  <span className="rounded-full bg-[#09090B] px-2.5 py-1 text-white">
                    category: concert
                  </span>
                  <span className="rounded-full border border-[#E5E5E0] bg-[#FAF9F6] px-2.5 py-1 text-[#27272A]">
                    venue: harbor
                  </span>
                  <span className="rounded-full border border-[#E5E5E0] bg-[#FAF9F6] px-2.5 py-1 text-[#27272A] tabular-nums">
                    $40 – $120
                  </span>
                  <span className="rounded-full border border-[#E5E5E0] bg-[#FAF9F6] px-2.5 py-1 text-[#27272A] tabular-nums">
                    Dec 2026
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-dashed border-[#E5E5E0] pt-3">
                  <div>
                    <p className="text-xs font-semibold text-[#09090B]">
                      Acoustic Unplugged Evening
                    </p>
                    <p className="font-mono text-[11px] text-[#71717A]">
                      Harbor Pavilion · $55.00
                    </p>
                  </div>
                  <span className="font-mono text-[10px] text-[#71717A]">
                    GET /search
                  </span>
                </div>
              </div>
            </div>

            {/* Bento Tile 3 (5 cols) — Immutable Price Receipts */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E5E5E0] bg-[#FAF9F6] p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#71717A]">
                  03 · Price Integrity
                </p>
                <h3 className="mt-2 font-editorial text-3xl font-normal text-[#09090B]">
                  Your receipt never drifts.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                  Exact integer-cent arithmetic locks your admission total at
                  booking time — immune to later box-office price edits.
                </p>
              </div>

              <div className="mt-7 rounded-xl border border-[#E5E5E0] bg-white p-4 font-mono text-xs">
                <div className="flex items-center justify-between text-[#52525B]">
                  <span>Booked snapshot</span>
                  <span className="tabular-nums">3 × $19.99</span>
                </div>
                <div className="mt-2 flex items-center justify-between border-t border-dashed border-[#E5E5E0] pt-2.5 text-sm font-semibold text-[#09090B]">
                  <span>Locked total</span>
                  <span className="tabular-nums">$59.97</span>
                </div>
                <p className="mt-2.5 text-[10px] text-[#71717A]">
                  Stored as numeric(14, 2) · Preserved if event price updates
                </p>
              </div>
            </div>

            {/* Bento Tile 4 (7 cols) — Full-Bleed Photographic Pre-Show Cancellation */}
            <div className="relative flex min-h-[270px] flex-col justify-between overflow-hidden rounded-2xl bg-[#09090B] p-6 text-white sm:p-8 lg:col-span-7">
              <img
                src="/images/sports.jpg"
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-50"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/65 to-[#09090B]/40"
              />

              <div className="relative z-10 max-w-md">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/65">
                  04 · Self-Service Passes
                </p>
                <h3 className="mt-2 font-editorial text-3xl font-normal text-white">
                  Cancel anytime before doors open.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  Only the pass holder can cancel, only before start time, and
                  never twice — returning every seat to live availability in a
                  single transaction.
                </p>
              </div>

              <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/15 bg-[#09090B]/75 px-4 py-3 font-mono text-xs backdrop-blur-md">
                <span className="inline-flex items-center gap-2 text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
                  SPRT-2027-01 · 2 tickets released
                </span>
                <span className="text-[#86EFAC] tabular-nums">
                  78 → 80 seats restored
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Obsidian Organizers & Interactive Digital Pass Specimen */}
      <section
        id="organizers"
        className="bg-[#09090B] py-20 text-white sm:py-28"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-6 lg:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
              For Venues & Promoters
            </p>
            <h2 className="font-editorial text-4xl font-normal leading-[1.04] tracking-[-0.015em] text-white sm:text-5xl">
              Full command of the{' '}
              <span className="italic text-[#D4D4C8]">house</span> inventory.
            </h2>
            <p className="max-w-lg text-base leading-relaxed text-white/70">
              Admin Studio gives operators direct control over every show —
              unique event codes, schedule and pricing updates, atomic seat
              expansion, and strict protection for events with active bookings.
            </p>

            <dl className="grid grid-cols-1 gap-4 border-t border-white/12 pt-6 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                  Event Codes
                </dt>
                <dd className="mt-1 text-sm font-medium text-white">
                  Case-insensitive unique
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                  Seat Expansion
                </dt>
                <dd className="mt-1 text-sm font-medium text-white">
                  Dedicated Add Seats
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                  Audit Safety
                </dt>
                <dd className="mt-1 text-sm font-medium text-white">
                  Booked events protected
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button asChild variant="light" size="lg">
                <Link to="/login">
                  Open Admin Studio
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Interactive Pass Specimen */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/12 bg-[#121215] p-4 sm:p-5">
              <div
                role="tablist"
                aria-label="Preview event category"
                className="grid grid-cols-4 gap-1 rounded-full border border-white/10 bg-white/5 p-1"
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
                        'rounded-full px-2 py-1.5 text-xs font-medium transition-all duration-150',
                        selected
                          ? 'bg-white text-[#09090B]'
                          : 'text-white/65 hover:text-white'
                      )}
                    >
                      {show.category}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 overflow-hidden rounded-xl bg-[#FAF9F6] text-[#09090B]">
                <div className="relative h-40 w-full overflow-hidden bg-[#09090B]">
                  <img
                    src={activeShow.image}
                    alt={activeShow.title}
                    className="h-full w-full object-cover transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/85 via-[#09090B]/20 to-transparent" />
                  <div className="absolute left-4 top-3.5 rounded-full bg-[#09090B]/70 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] text-white backdrop-blur-xs">
                    {activeShow.code}
                  </div>
                  <div className="absolute right-4 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#09090B]/70 px-2.5 py-0.5 font-mono text-[10px] text-[#86EFAC] backdrop-blur-xs tabular-nums">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
                    {activeShow.seats} seats
                  </div>
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-4">
                    <h3 className="font-editorial text-2xl font-normal leading-tight text-white">
                      {activeShow.title}
                    </h3>
                    <span className="shrink-0 font-mono text-xs text-white/80 tabular-nums">
                      {activeShow.month} {activeShow.day} · {activeShow.time}
                    </span>
                  </div>
                </div>

                {/* Perforated Lower Stub */}
                <div className="relative flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-[#D6D5CE] px-5 py-4">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-2.5 -top-2.5 h-5 w-5 rounded-full bg-[#121215]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-2.5 -top-2.5 h-5 w-5 rounded-full bg-[#121215]"
                  />

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Decrease preview tickets"
                      disabled={previewQty <= 1}
                      onClick={() => setPreviewQty((q) => Math.max(1, q - 1))}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D6D5CE] bg-white text-[#09090B] transition-colors hover:border-[#09090B] disabled:opacity-35"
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
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D6D5CE] bg-white text-[#09090B] transition-colors hover:border-[#09090B] disabled:opacity-35"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="text-right">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
                      Locked total
                    </p>
                    <p
                      data-testid="preview-total"
                      className="font-mono text-xl font-semibold text-[#09090B] tabular-nums"
                    >
                      {formatCurrency(previewTotal)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Straight Answers / FAQ */}
      <section id="faq" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#71717A]">
              Box Office Notes
            </p>
            <h2 className="mt-2 font-editorial text-4xl font-normal leading-[1.04] tracking-[-0.015em] text-[#09090B] sm:text-5xl">
              Questions, <span className="italic text-[#52525B]">answered.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#52525B]">
              Everything worth knowing about seat locks, cancellations, and
              pricing before you reserve.
            </p>
          </div>

          <div className="divide-y divide-[#E5E5E0] border-y border-[#E5E5E0] lg:col-span-8">
            {FAQS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#09090B]"
                  >
                    <span className="text-base font-medium tracking-[-0.01em] text-[#09090B]">
                      {item.q}
                    </span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#DCDCD5] text-[#52525B] transition-transform duration-200">
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pb-6 pr-12 text-sm leading-relaxed text-[#52525B]">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Proper Architectural Footer with Closing CTA & Signature Wordmark */}
      <footer className="overflow-hidden bg-[#09090B] text-white">
        {/* Closing Callout Band */}
        <div className="mx-auto max-w-6xl border-b border-white/12 px-5 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
                Open Now
              </p>
              <h2 className="mt-2 font-editorial text-5xl font-normal leading-[0.98] tracking-[-0.02em] text-white sm:text-6xl">
                Take your <span className="italic text-[#D4D4C8]">seat.</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button asChild variant="light" size="lg" className="group">
                <Link to="/register">
                  Create account
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
              </Button>
              <Button asChild variant="outlineLight" size="lg">
                <Link to="/login">Sign in</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Multi-Column Architectural Directory */}
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 py-14 sm:px-8 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <Link
              to="/"
              className="inline-block font-editorial text-2xl text-white"
            >
              StagePass
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-white/60">
              A live-event box office built around real-time inventory, atomic
              seat locking, price-locked passes, and straightforward
              cancellations.
            </p>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] text-[#86EFAC]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
              Box office operational
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div className="space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                Program
              </p>
              <ul className="space-y-2.5 text-sm text-white/75">
                <li>
                  <a href="#rooms" className="transition-colors hover:text-white">
                    Concerts
                  </a>
                </li>
                <li>
                  <a href="#rooms" className="transition-colors hover:text-white">
                    Conferences
                  </a>
                </li>
                <li>
                  <a href="#rooms" className="transition-colors hover:text-white">
                    Sports
                  </a>
                </li>
                <li>
                  <a href="#rooms" className="transition-colors hover:text-white">
                    Theatre
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                Platform
              </p>
              <ul className="space-y-2.5 text-sm text-white/75">
                <li>
                  <a
                    href="#platform"
                    className="transition-colors hover:text-white"
                  >
                    Seat Locking
                  </a>
                </li>
                <li>
                  <a
                    href="#platform"
                    className="transition-colors hover:text-white"
                  >
                    Multi-Axis Search
                  </a>
                </li>
                <li>
                  <a
                    href="#organizers"
                    className="transition-colors hover:text-white"
                  >
                    Admin Studio
                  </a>
                </li>
                <li>
                  <a href="#faq" className="transition-colors hover:text-white">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                Account
              </p>
              <ul className="space-y-2.5 text-sm text-white/75">
                <li>
                  <Link
                    to="/login"
                    className="transition-colors hover:text-white"
                  >
                    Sign in
                  </Link>
                </li>
                <li>
                  <Link
                    to="/register"
                    className="transition-colors hover:text-white"
                  >
                    Create account
                  </Link>
                </li>
                <li>
                  <Link
                    to="/bookings"
                    className="transition-colors hover:text-white"
                  >
                    My Bookings
                  </Link>
                </li>
                <li>
                  <Link
                    to="/admin"
                    className="transition-colors hover:text-white"
                  >
                    Organizer Portal
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Legal / Spec Baseline */}
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 border-t border-white/10 px-5 py-6 font-mono text-[11px] text-white/45 sm:flex-row sm:items-center sm:px-8">
          <span>© 2026 StagePass. All rights reserved.</span>
          <span>POSTGRESQL · TRANSACTIONAL SEAT INVENTORY</span>
        </div>

        {/* Monumental Editorial Signature Wordmark */}
        <div
          aria-hidden="true"
          className="mx-auto max-w-6xl select-none px-5 pt-2 sm:px-8"
        >
          <p className="font-editorial text-center text-[20vw] leading-[0.78] tracking-[-0.03em] text-white/[0.06] sm:text-[156px] lg:text-[210px]">
            StagePass
          </p>
        </div>
      </footer>
    </div>
  );
}
