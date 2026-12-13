import { ArrowRight, ArrowUpRight, Minus, Plus } from 'lucide-react';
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
    subtitle: 'Acoustic halls, symphonies & live stages',
    image: '/images/concert.jpg',
    span: 'md:col-span-7',
    aspect: 'aspect-[16/10]',
  },
  {
    title: 'Theatre',
    subtitle: 'Stage premieres & repertory nights',
    image: '/images/theatre.jpg',
    span: 'md:col-span-5',
    aspect: 'aspect-[16/10] md:aspect-auto md:h-full',
  },
  {
    title: 'Conferences',
    subtitle: 'Engineering summits & design talks',
    image: '/images/conference.jpg',
    span: 'md:col-span-5',
    aspect: 'aspect-[16/10] md:aspect-auto md:h-full',
  },
  {
    title: 'Sports',
    subtitle: 'Championship fixtures under floodlights',
    image: '/images/sports.jpg',
    span: 'md:col-span-7',
    aspect: 'aspect-[16/10]',
  },
];

const GUARANTEES = [
  {
    title: 'Live seat availability',
    detail:
      'Every event reflects exact remaining capacity. Sold-out rooms and started shows lock automatically.',
    spec: 'REAL-TIME',
  },
  {
    title: 'Atomic reservations',
    detail:
      'Transactional row locking guarantees the final two seats can never be double-booked under concurrent traffic.',
    spec: 'ROW LOCKED',
  },
  {
    title: 'Price-locked receipts',
    detail:
      'Your booking snapshots the exact admission price at checkout, untouched even if box-office pricing changes later.',
    spec: 'IMMUTABLE',
  },
  {
    title: 'Pre-show cancellation',
    detail:
      'Cancel any confirmed pass in your wallet before doors open and return those seats immediately to the room.',
    spec: 'INSTANT',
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
    <div className="min-h-screen bg-[#FAF9F6] text-[#09090B]">
      {/* Full-Bleed Cinematic Hero */}
      <section className="relative flex min-h-[88svh] flex-col justify-between overflow-hidden bg-[#09090B] text-white">
        <img
          src="/images/concert.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/55 to-[#09090B]/40"
        />

        {/* Floating Minimal Navigation */}
        <header className="relative z-20 mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link
            to="/"
            className="font-editorial text-2xl tracking-[-0.01em] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded"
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
            <a href="#precision" className="transition-colors hover:text-white">
              Precision
            </a>
            <a
              href="#organizers"
              className="transition-colors hover:text-white"
            >
              Organizers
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
              <h1 className="font-editorial text-5xl font-normal leading-[0.95] tracking-[-0.02em] text-white sm:text-7xl lg:text-[82px]">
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

          <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/15 pt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-white/55 sm:flex-row sm:items-center">
            <span>Concerts · Conferences · Sports · Theatre</span>
            <span>Real-time inventory · Atomic seat locking</span>
          </div>
        </div>
      </section>

      {/* Photographic Program Gallery */}
      <section id="rooms" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5E5E0] pb-8 sm:flex-row sm:items-end">
          <h2 className="font-editorial text-4xl font-normal leading-[1.05] tracking-[-0.015em] text-[#09090B] sm:text-5xl">
            Four rooms, <span className="italic text-[#52525B]">curated</span>{' '}
            for tonight.
          </h2>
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
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/85 via-[#09090B]/20 to-transparent" />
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

      {/* Swiss Editorial Precision Ledger */}
      <section id="precision" className="border-y border-[#E5E5E0] bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#71717A]">
              Box Office Engineering
            </p>
            <h2 className="mt-4 font-editorial text-4xl font-normal leading-[1.05] tracking-[-0.015em] text-[#09090B] sm:text-5xl">
              Built for nights that sell out in{' '}
              <span className="italic">seconds.</span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#52525B] sm:text-base">
              No stale counters, no surprise checkout totals, no race conditions
              on the last row. Every action writes directly against locked
              transactional inventory.
            </p>
          </div>

          <div className="divide-y divide-[#E5E5E0] border-t border-[#E5E5E0] lg:col-span-7 lg:border-t-0">
            {GUARANTEES.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between gap-3 py-6 first:pt-0 sm:flex-row sm:items-baseline sm:gap-8"
              >
                <div className="max-w-md space-y-1.5">
                  <h3 className="text-base font-semibold tracking-[-0.01em] text-[#09090B]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#52525B]">
                    {item.detail}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-[11px] tracking-[0.16em] text-[#71717A]">
                  {item.spec}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Obsidian Interactive Pass Specimen & Organizers */}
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
              Launch new shows with unique event codes, adjust schedules and
              ticket prices without touching past customer receipts, release
              extra blocks via Add Seats, and keep booked events protected from
              accidental deletion.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button asChild variant="light" size="lg">
                <Link to="/login">
                  Open Admin Studio
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Museum-Grade Interactive Pass Specimen */}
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
                <div className="relative h-36 w-full overflow-hidden bg-[#09090B]">
                  <img
                    src={activeShow.image}
                    alt={activeShow.title}
                    className="h-full w-full object-cover transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/80 via-[#09090B]/20 to-transparent" />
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

      {/* Quiet Editorial Closing Band */}
      <section className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 sm:py-32">
        <h2 className="font-editorial text-5xl font-normal leading-[0.98] tracking-[-0.02em] text-[#09090B] sm:text-6xl">
          Take your <span className="italic text-[#52525B]">seat.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#52525B] sm:text-base">
          Create an account in seconds to explore live upcoming shows and hold
          your passes in one place.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <Link to="/register">Create account</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/login">Sign in</Link>
          </Button>
        </div>
      </section>

      {/* Minimal Hairline Footer */}
      <footer className="border-t border-[#E5E5E0]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-7 text-xs text-[#71717A] sm:flex-row sm:px-8">
          <div className="flex items-center gap-3">
            <span className="font-editorial text-lg text-[#09090B]">
              StagePass
            </span>
            <span className="text-[#D4D4D8]">/</span>
            <span className="font-mono text-[11px]">
              LIVE EVENT BOX OFFICE
            </span>
          </div>
          <div className="flex items-center gap-6 font-medium text-[#52525B]">
            <Link to="/login" className="transition-colors hover:text-[#09090B]">
              Sign in
            </Link>
            <Link
              to="/register"
              className="transition-colors hover:text-[#09090B]"
            >
              Create account
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
