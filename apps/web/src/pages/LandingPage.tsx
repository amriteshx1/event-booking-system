import { ArrowRight, ArrowUpRight, ChevronDown, Minus, Plus } from 'lucide-react';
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
  roomNote: string;
  format: string;
  image: string;
  month: string;
  day: string;
  dateLabel: string;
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
    roomNote:
      'Tiered timber acoustics for touring ensembles, orchestral sets, and late-night live sessions.',
    format: 'Standing floor & tiered balconies',
    image: '/images/concert.jpg',
    month: 'DEC',
    day: '27',
    dateLabel: 'Sun, Dec 27',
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
    roomNote:
      'Proscenium sightlines for contemporary plays, dramatic revivals, and opening-night premieres.',
    format: 'Reserved stalls & dress circle',
    image: '/images/theatre.jpg',
    month: 'JAN',
    day: '11',
    dateLabel: 'Mon, Jan 11',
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
    roomNote:
      'Keynote auditoriums and workshop halls for engineering summits, product forums, and architecture talks.',
    format: 'Full-day pass & keynote seating',
    image: '/images/conference.jpg',
    month: 'JAN',
    day: '02',
    dateLabel: 'Sat, Jan 2',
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
    roomNote:
      'Floodlit bowl seating for championship matches, derby nights, and tournament finals.',
    format: 'Lower bowl & club sections',
    image: '/images/sports.jpg',
    month: 'DEC',
    day: '22',
    dateLabel: 'Tue, Dec 22',
    time: '5:00 PM',
    price: 45.0,
    seats: 80,
  },
];

const SCHEDULE_ITEMS = [
  {
    code: 'CONC-2027-02',
    category: 'concert',
    title: 'Acoustic Unplugged Evening',
    venue: 'Harbor Pavilion',
    month: 'Dec',
    day: '20',
    time: '8:00 PM',
    price: 55.0,
    seats: 0,
  },
  {
    code: 'SPRT-2027-01',
    category: 'sports',
    title: 'City Championship Finals',
    venue: 'National Sports Stadium',
    month: 'Dec',
    day: '22',
    time: '5:00 PM',
    price: 45.0,
    seats: 78,
  },
  {
    code: 'CONC-2027-01',
    category: 'concert',
    title: 'Midnight Echoes Live Concert',
    venue: 'Grand Arena Auditorium',
    month: 'Dec',
    day: '27',
    time: '7:00 PM',
    price: 79.5,
    seats: 120,
  },
  {
    code: 'CONF-2027-01',
    category: 'conference',
    title: 'Full-Stack Engineering Summit',
    venue: 'Metro Convention Center',
    month: 'Jan',
    day: '02',
    time: '9:00 AM',
    price: 199.0,
    seats: 250,
  },
  {
    code: 'THTR-2027-01',
    category: 'theatre',
    title: 'The Glass Horizon',
    venue: 'Royal Civic Theatre',
    month: 'Jan',
    day: '11',
    time: '6:00 PM',
    price: 62.0,
    seats: 45,
  },
  {
    code: 'CONF-2027-02',
    category: 'conference',
    title: 'Cloud Architecture & Distributed Systems Day',
    venue: 'Tech Park Hall B',
    month: 'Jan',
    day: '26',
    time: '10:00 AM',
    price: 149.99,
    seats: 150,
  },
];

const PRINCIPLES = [
  {
    title: 'Seats are counted live',
    body: 'Every booking and cancellation updates the room instantly. When the last seat goes, booking closes — no waitlist surprises, no double-sold rows.',
  },
  {
    title: 'Prices lock at checkout',
    body: 'The unit price and total are written onto your booking at purchase. Later pricing changes never touch what you already paid.',
  },
  {
    title: 'Cancel until doors open',
    body: 'Release your tickets from My Bookings before start time. Seats return to the room and the booking can never be cancelled twice.',
  },
];

const FAQS = [
  {
    q: 'Can I cancel my tickets if my plans change?',
    a: 'Yes. Any confirmed booking can be cancelled from My Bookings at any time before the event starts. Your tickets return to available seats immediately and the booking is marked cancelled so it cannot be cancelled twice.',
  },
  {
    q: 'Does my booking price change if ticket prices update later?',
    a: 'Never. StagePass records the unit price and total price at checkout on your booking receipt, so later schedule or pricing edits never alter what you paid.',
  },
  {
    q: 'What happens when an event sells out or already started?',
    a: 'Booking closes automatically the instant available seats reach zero or the start time passes. Sold-out and started events are clearly marked and cannot accept new reservations.',
  },
  {
    q: 'How do venue organizers release additional seating blocks?',
    a: 'Admin accounts use Add Seats in Admin Studio to expand open capacity atomically, without modifying unrelated event details or disturbing active reservations.',
  },
  {
    q: 'Can an event with existing customer bookings be deleted?',
    a: 'No. To protect guest receipts and booking history, StagePass rejects deletion with a conflict error whenever an event already has booking records.',
  },
];

type ScheduleFilter = 'all' | 'concert' | 'theatre' | 'conference' | 'sports';

/** Underlined text tab: the one control style used across the page. */
function TextTab({
  active,
  onDark = false,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  active: boolean;
  onDark?: boolean;
}) {
  return (
    <button
      type="button"
      className={cn(
        'border-b-2 pb-0.5 text-sm font-medium transition-colors duration-150',
        active
          ? onDark
            ? 'border-white text-white'
            : 'border-[#111111] text-[#111111]'
          : onDark
            ? 'border-transparent text-white/55 hover:text-white'
            : 'border-transparent text-[#6B675D] hover:text-[#111111]',
        className
      )}
      {...props}
    />
  );
}

export function LandingPage() {
  const [heroSceneId, setHeroSceneId] = React.useState<string>('concert');
  const [scheduleFilter, setScheduleFilter] =
    React.useState<ScheduleFilter>('all');
  const [passSceneId, setPassSceneId] = React.useState<string>('concert');
  const [previewQty, setPreviewQty] = React.useState<number>(2);
  const [receiptCancelled, setReceiptCancelled] = React.useState(false);
  const [venueSceneId, setVenueSceneId] = React.useState<string>('concert');
  const [demoAdminSeats, setDemoAdminSeats] = React.useState<number>(120);
  const [demoDeleteBlocked, setDemoDeleteBlocked] = React.useState(false);
  const [openFaqIdx, setOpenFaqIdx] = React.useState<number>(0);

  const heroScene = SCENES.find((s) => s.id === heroSceneId) ?? SCENES[0]!;
  const passScene = SCENES.find((s) => s.id === passSceneId) ?? SCENES[0]!;
  const venueScene = SCENES.find((s) => s.id === venueSceneId) ?? SCENES[0]!;

  const previewTotal =
    (Math.round(passScene.price * 100) * previewQty) / 100;
  const roomPool = receiptCancelled
    ? passScene.seats
    : passScene.seats - previewQty;
  const adminTotalOpenSeats = 523 + demoAdminSeats;

  const visibleSchedule =
    scheduleFilter === 'all'
      ? SCHEDULE_ITEMS
      : SCHEDULE_ITEMS.filter((item) => item.category === scheduleFilter);

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      <header className="sticky top-0 z-40 border-b border-[#E4E4E7] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="rounded font-editorial text-lg font-semibold tracking-[-0.03em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
          >
            StagePass
          </Link>

          <nav
            aria-label="Landing navigation"
            className="hidden items-center gap-8 text-sm font-medium text-[#6B675D] md:flex"
          >
            <a href="#lineup" className="transition-colors hover:text-[#111111]">
              Programme
            </a>
            <a href="#passes" className="transition-colors hover:text-[#111111]">
              Box office
            </a>
            <a href="#venues" className="transition-colors hover:text-[#111111]">
              Venues
            </a>
            <a
              href="#organizers"
              className="transition-colors hover:text-[#111111]"
            >
              Organizers
            </a>
            <a href="#faq" className="transition-colors hover:text-[#111111]">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link to="/login">Sign in</Link>
            </Button>
            <Button asChild variant="primary" size="sm">
              <Link to="/register">Get passes</Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        {/* 1. Poster-scale headline over a single wide photograph */}
        <section className="mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 sm:pb-28 sm:pt-20 lg:px-8">
          <h1 className="font-editorial text-[clamp(3.25rem,10.5vw,9.5rem)] font-semibold leading-[0.88] tracking-[-0.055em]">
            Live nights,
            <br />
            booked cleanly.
          </h1>

          <div className="mt-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <p className="max-w-md text-base leading-relaxed text-[#3A3830] sm:text-lg lg:col-span-5">
              A box office for concerts, theatre, sports and summits. Live seat
              counts, prices locked at checkout, and cancellation until doors
              open.
            </p>
            <div className="flex flex-wrap items-center gap-3 lg:col-span-7 lg:justify-end">
              <Button asChild variant="accent" size="lg" className="group">
                <Link to="/register">
                  Create free account
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/login">Sign in</Link>
              </Button>
            </div>
          </div>

          <div className="mt-12">
            <div className="relative aspect-[16/8] overflow-hidden rounded-[3px] bg-[#111111]">
              {SCENES.map((scene) => (
                <img
                  key={scene.id}
                  src={scene.image}
                  alt=""
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ease-out',
                    scene.id === heroScene.id ? 'opacity-100' : 'opacity-0'
                  )}
                />
              ))}
            </div>

            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div
                role="group"
                aria-label="Preview venue atmosphere"
                className="flex flex-wrap items-center gap-x-6 gap-y-2"
              >
                {SCENES.map((scene) => (
                  <TextTab
                    key={scene.id}
                    active={scene.id === heroScene.id}
                    aria-pressed={scene.id === heroScene.id}
                    onClick={() => setHeroSceneId(scene.id)}
                  >
                    {scene.label}
                  </TextTab>
                ))}
              </div>
              <p
                key={heroScene.id}
                className="animate-text-swap text-xs text-[#6B675D]"
              >
                {heroScene.caption}
              </p>
            </div>

            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[#111111] pt-4 text-sm sm:grid-cols-4">
              <div className="min-w-0">
                <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6B675D]">
                  Featuring
                </dt>
                <dd
                  key={`t-${heroScene.id}`}
                  className="animate-text-swap mt-1 truncate font-medium"
                >
                  {heroScene.title}
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6B675D]">
                  Doors
                </dt>
                <dd
                  key={`d-${heroScene.id}`}
                  className="animate-text-swap mt-1 truncate font-mono tabular-nums"
                >
                  {heroScene.dateLabel} · {heroScene.time}
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6B675D]">
                  Open seats
                </dt>
                <dd
                  key={`s-${heroScene.id}`}
                  className="animate-number-pop mt-1 font-mono tabular-nums"
                >
                  {heroScene.seats}
                </dd>
              </div>
              <div className="min-w-0 sm:text-right">
                <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6B675D]">
                  Admission
                </dt>
                <dd
                  key={`p-${heroScene.id}`}
                  className="animate-number-pop mt-1 font-mono font-semibold tabular-nums"
                >
                  {formatCurrency(heroScene.price)}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* 2. The programme: a ruled schedule, set large, no cards */}
        <section
          id="lineup"
          className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 sm:pb-32 lg:px-8"
        >
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <h2 className="font-editorial text-5xl font-semibold leading-none tracking-[-0.05em] sm:text-7xl">
              Programme
            </h2>
            <div
              role="group"
              aria-label="Filter season programme"
              className="flex flex-wrap items-center gap-x-6 gap-y-2"
            >
              {(
                [
                  { id: 'all', label: 'All rooms' },
                  { id: 'concert', label: 'Concerts' },
                  { id: 'theatre', label: 'Theatre' },
                  { id: 'conference', label: 'Conferences' },
                  { id: 'sports', label: 'Sports' },
                ] as const
              ).map((tab) => (
                <TextTab
                  key={tab.id}
                  active={scheduleFilter === tab.id}
                  aria-pressed={scheduleFilter === tab.id}
                  onClick={() => setScheduleFilter(tab.id)}
                >
                  {tab.label}
                </TextTab>
              ))}
            </div>
          </div>

          <div
            key={scheduleFilter}
            data-testid="programme-list"
            className="animate-text-swap mt-8 border-t border-[#111111]"
          >
            {visibleSchedule.map((row) => (
              <Link
                key={row.code}
                to="/login"
                className="group grid grid-cols-[3.5rem_1fr] items-baseline gap-x-5 gap-y-1 border-b border-[#DDD8CC] py-6 transition-colors duration-150 hover:bg-white/60 md:grid-cols-[6rem_1fr_9rem_8rem_2rem] md:gap-x-8"
              >
                <div className="leading-none">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6B675D]">
                    {row.month}
                  </p>
                  <p className="mt-1 font-editorial text-4xl font-semibold tracking-[-0.04em] tabular-nums">
                    {row.day}
                  </p>
                </div>

                <div className="min-w-0">
                  <p
                    className={cn(
                      'truncate text-2xl font-semibold tracking-[-0.03em] transition-transform duration-150 ease-out group-hover:translate-x-1 sm:text-3xl',
                      row.seats === 0 && 'text-[#8B877B] line-through decoration-1'
                    )}
                  >
                    {row.title}
                  </p>
                  <p className="mt-1 truncate text-sm text-[#575550]">
                    {row.venue}
                    <span className="mx-1.5 text-[#B8B3A6]">/</span>
                    <span className="font-mono text-xs tabular-nums">
                      {row.time}
                    </span>
                  </p>
                </div>

                <p className="col-start-2 font-mono text-xs tabular-nums text-[#575550] md:col-start-auto md:text-right">
                  {row.seats === 0 ? 'No seats left' : `${row.seats} seats open`}
                </p>

                <p className="col-start-2 font-mono text-lg font-semibold tabular-nums md:col-start-auto md:text-right">
                  {formatCurrency(row.price)}
                </p>

                <ArrowUpRight className="hidden h-5 w-5 text-[#B8B3A6] transition-colors duration-150 group-hover:text-[#111111] md:block" />
              </Link>
            ))}
          </div>
        </section>

        {/* 3. One thermal receipt: price lock, seat count, cancellation, all live */}
        <section
          id="passes"
          className="border-y border-[#E4E4E7] bg-white py-24 sm:py-32"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
            <div className="lg:col-span-6">
              <h2 className="font-editorial text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl">
                Counted live.
                <br />
                Priced once.
                <br />
                Yours until doors.
              </h2>

              <div className="mt-12 divide-y divide-[#CFCABD] border-y border-[#CFCABD]">
                {PRINCIPLES.map((item) => (
                  <div key={item.title} className="py-5">
                    <h3 className="text-base font-semibold tracking-[-0.015em]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[#575550]">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="mb-3 text-xs text-[#6B675D]">
                Try it — this receipt is live.
              </p>
              <div className="border border-[#D4D4D8] bg-white p-6 font-mono text-[13px] shadow-[0_12px_32px_-20px_rgba(17,17,17,0.14)] sm:p-8">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#6B675D]">
                  <span>StagePass Box Office</span>
                  <span key={passScene.id} className="animate-text-swap">
                    {passScene.code}
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Preview event category"
                  className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-sans"
                >
                  {SCENES.map((show) => (
                    <TextTab
                      key={show.id}
                      role="tab"
                      active={show.id === passScene.id}
                      aria-selected={show.id === passScene.id}
                      onClick={() => {
                        setPassSceneId(show.id);
                        setReceiptCancelled(false);
                      }}
                    >
                      {show.label}
                    </TextTab>
                  ))}
                </div>

                <div className="mt-6 border-t border-dashed border-[#B8B3A6] pt-5">
                  <p
                    key={`t-${passScene.id}`}
                    className="animate-text-swap font-sans text-2xl font-semibold tracking-[-0.03em] text-[#111111]"
                  >
                    {passScene.title}
                  </p>
                  <p className="mt-1 text-[#575550]">
                    {passScene.venue} · {passScene.dateLabel} · {passScene.time}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-dashed border-[#B8B3A6] pt-5">
                  <span className="text-[#575550]">Tickets</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Decrease preview tickets"
                      disabled={previewQty <= 1 || receiptCancelled}
                      onClick={() => setPreviewQty((q) => Math.max(1, q - 1))}
                      className="flex h-8 w-8 items-center justify-center rounded-[3px] border border-[#CFCABD] transition-colors hover:border-[#111111] active:scale-[0.97] disabled:opacity-30"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span
                      key={previewQty}
                      data-testid="preview-qty"
                      className="animate-number-pop min-w-[5.25rem] whitespace-nowrap text-center tabular-nums"
                    >
                      {previewQty} {previewQty === 1 ? 'ticket' : 'tickets'}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase preview tickets"
                      disabled={previewQty >= 6 || receiptCancelled}
                      onClick={() => setPreviewQty((q) => Math.min(6, q + 1))}
                      className="flex h-8 w-8 items-center justify-center rounded-[3px] border border-[#CFCABD] transition-colors hover:border-[#111111] active:scale-[0.97] disabled:opacity-30"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-[#575550]">
                  <span>Unit price (locked)</span>
                  <span className="tabular-nums">
                    {formatCurrency(passScene.price)}
                  </span>
                </div>

                <div className="mt-4 flex items-baseline justify-between border-t border-dashed border-[#B8B3A6] pt-5">
                  <span className="text-[#575550]">Total</span>
                  <span
                    key={previewTotal}
                    data-testid="preview-total"
                    className={cn(
                      'animate-number-pop text-3xl font-semibold tabular-nums text-[#111111]',
                      receiptCancelled && 'text-[#8B877B] line-through decoration-1'
                    )}
                  >
                    {formatCurrency(previewTotal)}
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4 border-t border-dashed border-[#B8B3A6] pt-5 text-[#575550]">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em]">
                      Status
                    </p>
                    <p
                      key={receiptCancelled ? 'c' : 'k'}
                      data-testid="cancel-demo-status"
                      className={cn(
                        'animate-text-swap mt-1 font-semibold',
                        receiptCancelled ? 'text-[#6B675D]' : 'text-[#15803D]'
                      )}
                    >
                      {receiptCancelled ? 'Cancelled' : 'Confirmed'}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] uppercase tracking-[0.12em]">
                      Room pool
                    </p>
                    <p
                      key={roomPool}
                      data-testid="cancel-demo-seats"
                      className="animate-number-pop mt-1 font-semibold tabular-nums text-[#111111]"
                    >
                      {roomPool} seats open
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 font-sans">
                  <button
                    type="button"
                    onClick={() => setReceiptCancelled((c) => !c)}
                    className="text-sm font-medium text-[#111111] underline decoration-[#B8B3A6] underline-offset-4 transition-colors hover:decoration-[#111111]"
                  >
                    {receiptCancelled ? 'Restore booking' : 'Cancel booking'}
                  </button>
                  <Button asChild variant="accent" size="md">
                    <Link to="/register">Reserve yours</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Venues: the photograph is the section */}
        <section
          id="venues"
          className="relative flex min-h-[720px] items-end overflow-hidden bg-[#0E0E0F] text-white"
        >
          {SCENES.map((room) => (
            <img
              key={room.id}
              src={room.image}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className={cn(
                'pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-out',
                room.id === venueScene.id ? 'opacity-70' : 'opacity-0'
              )}
            />
          ))}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0E0E0F] via-[#0E0E0F]/70 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0E0F]/80 via-transparent to-transparent"
          />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
            <h2 className="font-editorial text-5xl font-semibold leading-none tracking-[-0.05em] sm:text-7xl">
              Four rooms.
            </h2>

            <ul className="mt-10 max-w-3xl divide-y divide-white/15 border-y border-white/15">
              {SCENES.map((room) => {
                const selected = room.id === venueScene.id;
                return (
                  <li key={room.id}>
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setVenueSceneId(room.id)}
                      className={cn(
                        'flex w-full items-baseline justify-between gap-4 py-4 text-left transition-colors duration-150',
                        selected ? 'text-white' : 'text-white/45 hover:text-white/80'
                      )}
                    >
                      <span className="text-2xl font-semibold tracking-[-0.03em] sm:text-4xl">
                        {room.venue}
                      </span>
                      <span className="shrink-0 font-mono text-xs">
                        {room.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div
              key={venueScene.id}
              className="animate-text-swap mt-8 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-[1fr_auto] sm:items-end"
            >
              <div>
                <p className="max-w-md text-sm leading-relaxed text-white/75">
                  {venueScene.roomNote}
                </p>
                <p className="mt-3 font-mono text-xs text-white/55">
                  {venueScene.format} · Next: {venueScene.title},{' '}
                  {venueScene.dateLabel} · {venueScene.seats} seats ·{' '}
                  {formatCurrency(venueScene.price)}
                </p>
              </div>
              <Button asChild variant="light" size="md">
                <Link to="/login">
                  Browse room
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* 5. Organizers: a plain ruled ledger, the same one they get in-app */}
        <section
          id="organizers"
          className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
        >
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="font-editorial text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl">
                For the people who run the room.
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-[#3A3830]">
                Admin Studio is a single inventory ledger. Publish events with
                unique codes, release extra seating without touching live
                orders, and never lose a guest's booking history.
              </p>
              <div className="mt-8">
                <Button asChild variant="primary" size="lg">
                  <Link to="/login">
                    Open Admin Studio
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="flex items-end justify-between border-b border-[#111111] pb-3">
                <p className="text-xs text-[#6B675D]">
                  Try it — this ledger is live.
                </p>
                <p className="font-mono text-xs tabular-nums text-[#575550]">
                  Open seats{' '}
                  <strong
                    key={adminTotalOpenSeats}
                    data-testid="admin-total-open"
                    className="animate-number-pop inline-block text-[#111111]"
                  >
                    {adminTotalOpenSeats}
                  </strong>
                </p>
              </div>

              <div className="divide-y divide-[#DDD8CC] border-b border-[#DDD8CC]">
                <div className="grid grid-cols-[1fr_auto] items-center gap-4 py-5 sm:grid-cols-[1fr_8rem_auto]">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-[#6B675D]">
                      CONC-2027-01
                    </p>
                    <p className="truncate text-lg font-semibold tracking-[-0.02em]">
                      Midnight Echoes Live Concert
                    </p>
                  </div>
                  <p
                    key={demoAdminSeats}
                    data-testid="admin-demo-seats"
                    className="animate-number-pop hidden font-mono text-sm font-semibold tabular-nums sm:block sm:text-right"
                  >
                    {demoAdminSeats} seats
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setDemoAdminSeats((s) => s + 50)}
                  >
                    +50 seats
                  </Button>
                </div>

                <div className="grid grid-cols-[1fr_auto] items-center gap-4 py-5 sm:grid-cols-[1fr_8rem_auto]">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-[#6B675D]">
                      CONF-2027-01
                    </p>
                    <p className="truncate text-lg font-semibold tracking-[-0.02em]">
                      Full-Stack Engineering Summit
                    </p>
                  </div>
                  <p className="hidden font-mono text-sm font-semibold tabular-nums sm:block sm:text-right">
                    250 seats
                  </p>
                  <span className="w-[5.5rem]" aria-hidden="true" />
                </div>

                <div className="py-5">
                  <div className="grid grid-cols-[1fr_auto] items-center gap-4 sm:grid-cols-[1fr_8rem_auto]">
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-[#6B675D]">
                        SPRT-2027-01
                      </p>
                      <p className="truncate text-lg font-semibold tracking-[-0.02em]">
                        City Championship Finals
                      </p>
                    </div>
                    <p className="hidden font-mono text-sm font-semibold tabular-nums sm:block sm:text-right">
                      78 seats
                    </p>
                    <Button
                      variant="destructiveOutline"
                      size="sm"
                      onClick={() => setDemoDeleteBlocked(true)}
                    >
                      Test delete guard
                    </Button>
                  </div>

                  <div className="panel-reveal" data-open={demoDeleteBlocked}>
                    <div>
                      <p
                        data-testid="admin-delete-guard-alert"
                        className="mt-4 border-l-2 border-[#B91C1C] pl-3 font-mono text-xs leading-relaxed text-[#991B1B]"
                      >
                        409 Conflict — cannot delete an event with existing
                        bookings. Guest history stays protected.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {(demoAdminSeats > 120 || demoDeleteBlocked) && (
                <button
                  type="button"
                  onClick={() => {
                    setDemoAdminSeats(120);
                    setDemoDeleteBlocked(false);
                  }}
                  className="mt-3 text-xs text-[#6B675D] underline underline-offset-4 transition-colors hover:text-[#111111]"
                >
                  Reset ledger
                </button>
              )}
            </div>
          </div>
        </section>

        {/* 6. FAQ */}
        <section
          id="faq"
          className="border-t border-[#DDD8CC] bg-white py-24 sm:py-32"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-4">
              <h2 className="font-editorial text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl">
                Box office
                <br />
                questions.
              </h2>
            </div>

            <div className="divide-y divide-[#DDD8CC] border-y border-[#111111] lg:col-span-8">
              {FAQS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left text-lg font-semibold tracking-[-0.02em] transition-colors hover:text-[#575550]"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={cn(
                          'h-4 w-4 shrink-0 text-[#6B675D] transition-transform duration-200 ease-out',
                          isOpen && 'rotate-180 text-[#111111]'
                        )}
                      />
                    </button>

                    <div className="panel-reveal" data-open={isOpen}>
                      <div>
                        <p className="max-w-2xl pb-6 text-sm leading-relaxed text-[#575550]">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. Closing */}
        <section className="relative overflow-hidden bg-[#0E0E0F] text-white">
          <img
            src="/images/theatre.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-35"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0E0E0F] via-[#0E0E0F]/80 to-transparent"
          />
          <div className="relative z-10 mx-auto max-w-7xl px-4 py-28 sm:px-6 sm:py-40 lg:px-8">
            <h2 className="max-w-4xl font-editorial text-[clamp(2.75rem,8vw,7rem)] font-semibold leading-[0.92] tracking-[-0.055em]">
              See you in the front row.
            </h2>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button asChild variant="accent" size="lg" className="group">
                <Link to="/register">
                  Get started free
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5" />
                </Link>
              </Button>
              <Button asChild variant="outlineLight" size="lg">
                <Link to="/login">Sign in</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0E0E0F] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Link
                to="/"
                className="font-editorial text-lg font-semibold tracking-[-0.03em]"
              >
                StagePass
              </Link>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/60">
                Direct ticketing for concerts, theatre, sports and summits.
                Live seat counts, locked pricing.
              </p>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold">Explore</h3>
              <ul className="mt-3.5 space-y-2.5 text-sm text-white/60">
                <li>
                  <a href="#lineup" className="transition-colors hover:text-white">
                    Programme
                  </a>
                </li>
                <li>
                  <a href="#passes" className="transition-colors hover:text-white">
                    Box office
                  </a>
                </li>
                <li>
                  <a href="#venues" className="transition-colors hover:text-white">
                    Venues
                  </a>
                </li>
                <li>
                  <a href="#faq" className="transition-colors hover:text-white">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold">Box Office</h3>
              <ul className="mt-3.5 space-y-2.5 text-sm text-white/60">
                <li>
                  <Link to="/login" className="transition-colors hover:text-white">
                    Upcoming Events
                  </Link>
                </li>
                <li>
                  <Link to="/bookings" className="transition-colors hover:text-white">
                    My Bookings
                  </Link>
                </li>
                <li>
                  <Link to="/admin" className="transition-colors hover:text-white">
                    Admin Studio
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold">Account</h3>
              <ul className="mt-3.5 space-y-2.5 text-sm text-white/60">
                <li>
                  <Link to="/login" className="transition-colors hover:text-white">
                    Sign in
                  </Link>
                </li>
                <li>
                  <Link to="/register" className="transition-colors hover:text-white">
                    Create account
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center">
            <span>© 2026 StagePass. All rights reserved.</span>
            <span className="font-mono">
              Concerts · Theatre · Conferences · Sports
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
