import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Lock,
  Minus,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  Trash2,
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
      'Tiered timber acoustics built for touring ensembles, orchestral sets, and intimate late-night live sessions.',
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
      'Classic proscenium sightlines tailored for contemporary plays, dramatic revivals, and opening-night premieres.',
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
      'Keynote auditoriums and workshop halls built for engineering summits, product forums, and architecture talks.',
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
      'Floodlit bowl seating for evening championship matches, local derby nights, and tournament finals.',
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
    label: 'Concert',
    title: 'Acoustic Unplugged Evening',
    venue: 'Harbor Pavilion',
    date: 'DEC 20',
    time: '8:00 PM',
    price: 55.0,
    seats: 0,
  },
  {
    code: 'SPRT-2027-01',
    category: 'sports',
    label: 'Sports',
    title: 'City Championship Finals',
    venue: 'National Sports Stadium',
    date: 'DEC 22',
    time: '5:00 PM',
    price: 45.0,
    seats: 78,
  },
  {
    code: 'CONC-2027-01',
    category: 'concert',
    label: 'Concert',
    title: 'Midnight Echoes Live Concert',
    venue: 'Grand Arena Auditorium',
    date: 'DEC 27',
    time: '7:00 PM',
    price: 79.5,
    seats: 120,
  },
  {
    code: 'CONF-2027-01',
    category: 'conference',
    label: 'Conference',
    title: 'Full-Stack Engineering Summit',
    venue: 'Metro Convention Center',
    date: 'JAN 02',
    time: '9:00 AM',
    price: 199.0,
    seats: 250,
  },
  {
    code: 'THTR-2027-01',
    category: 'theatre',
    label: 'Theatre',
    title: 'The Glass Horizon',
    venue: 'Royal Civic Theatre',
    date: 'JAN 11',
    time: '6:00 PM',
    price: 62.0,
    seats: 45,
  },
  {
    code: 'CONF-2027-02',
    category: 'conference',
    label: 'Conference',
    title: 'Cloud Architecture & Distributed Systems Day',
    venue: 'Tech Park Hall B',
    date: 'JAN 26',
    time: '10:00 AM',
    price: 149.99,
    seats: 150,
  },
];

const JOURNEY_STEPS = [
  {
    label: 'Discover',
    title: 'Filter the live schedule in seconds',
    body: 'Narrow upcoming concerts, theatre, sports, and conferences by name, venue, category, date window, or ticket budget.',
  },
  {
    label: 'Reserve',
    title: 'Lock seats at the posted price',
    body: 'Choose your exact ticket count, confirm the total upfront, and lock that price on your booking receipt permanently.',
  },
  {
    label: 'Manage',
    title: 'Cancel before doors open',
    body: 'Track every confirmed or cancelled order in My Bookings and release unused seats straight back to the room before start time.',
  },
];

const FAQS = [
  {
    q: 'Can I cancel my tickets if my plans change?',
    a: 'Yes. Any confirmed booking can be cancelled directly from My Bookings at any time before the event starts. Your tickets return to available seats immediately and the booking is marked cancelled so it cannot be cancelled twice.',
  },
  {
    q: 'Does my booking price change if ticket prices update later?',
    a: 'Never. StagePass records the unit price and total price at checkout on your booking receipt, so later schedule or pricing edits never alter what you paid.',
  },
  {
    q: 'What happens when an event sells out or already started?',
    a: 'Booking closes automatically the instant available seats reach zero or the event start time passes. Sold-out and started events clearly indicate their status and cannot accept new reservations.',
  },
  {
    q: 'How do venue organizers release additional seating blocks?',
    a: 'Admin accounts use Add Seats in Admin Studio to expand open capacity atomically without modifying unrelated event details or disturbing active reservations.',
  },
  {
    q: 'Can an event with existing customer bookings be deleted?',
    a: 'No. To protect guest receipts and booking history, StagePass rejects deletion with a conflict error whenever an event already has booking records.',
  },
];

type ScheduleFilter = 'all' | 'concert' | 'theatre' | 'conference' | 'sports';
type MiniFilter = 'all' | 'under75' | 'concerts';

const MINI_ROOM_SEATS = Array.from({ length: 24 }, (_, idx) => idx);

export function LandingPage() {
  const [scrolled, setScrolled] = React.useState(false);
  const [heroSceneId, setHeroSceneId] = React.useState<string>('concert');
  const [scheduleFilter, setScheduleFilter] =
    React.useState<ScheduleFilter>('all');
  const [passSceneId, setPassSceneId] = React.useState<string>('concert');
  const [previewQty, setPreviewQty] = React.useState<number>(2);
  const [venueSceneId, setVenueSceneId] = React.useState<string>('concert');

  // Interactive Bento & Admin Studio states
  const [demoCancelled, setDemoCancelled] = React.useState<boolean>(false);
  const [demoRoomSoldOut, setDemoRoomSoldOut] = React.useState<boolean>(false);
  const [miniFilter, setMiniFilter] = React.useState<MiniFilter>('all');
  const [demoAdminSeats, setDemoAdminSeats] = React.useState<number>(120);
  const [demoDeleteBlocked, setDemoDeleteBlocked] =
    React.useState<boolean>(false);
  const [openFaqIdx, setOpenFaqIdx] = React.useState<number>(0);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const heroScene = SCENES.find((s) => s.id === heroSceneId) ?? SCENES[0]!;
  const passScene = SCENES.find((s) => s.id === passSceneId) ?? SCENES[0]!;
  const venueScene = SCENES.find((s) => s.id === venueSceneId) ?? SCENES[0]!;
  const previewTotal =
    (Math.round(passScene.price * 100) * previewQty) / 100;

  const cancelDemoVenueSeats = demoCancelled ? 80 : 78;
  const capacityRemaining = demoRoomSoldOut ? 0 : 2;
  const adminTotalOpenSeats = 523 + demoAdminSeats;

  const visibleSchedule =
    scheduleFilter === 'all'
      ? SCHEDULE_ITEMS
      : SCHEDULE_ITEMS.filter((item) => item.category === scheduleFilter);

  const miniFilteredEvents = SCHEDULE_ITEMS.filter((item) => {
    if (miniFilter === 'under75') return item.price <= 75;
    if (miniFilter === 'concerts') return item.category === 'concert';
    return true;
  }).slice(0, 3);

  const featuredPrimary = SCENES[0]!;
  const featuredSecondary = SCENES.slice(1);

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#111111]">
      {/* Scroll-Aware Floating Top Navigation */}
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-all duration-200 ease-out',
          scrolled
            ? 'border-b border-[#E5E2D9] bg-[#F7F6F2]/92 text-[#111111] backdrop-blur-md'
            : 'border-b border-white/10 bg-[#0E0E0F]/35 text-white backdrop-blur-sm'
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className={cn(
              'rounded-lg font-editorial text-lg font-semibold tracking-[-0.03em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D1C]',
              scrolled ? 'text-[#111111]' : 'text-white'
            )}
          >
            StagePass
          </Link>

          <nav
            aria-label="Landing navigation"
            className={cn(
              'hidden items-center gap-7 text-sm font-medium md:flex',
              scrolled ? 'text-[#575550]' : 'text-white/75'
            )}
          >
            <a
              href="#lineup"
              className={cn(
                'transition-colors',
                scrolled ? 'hover:text-[#111111]' : 'hover:text-white'
              )}
            >
              Season
            </a>
            <a
              href="#passes"
              className={cn(
                'transition-colors',
                scrolled ? 'hover:text-[#111111]' : 'hover:text-white'
              )}
            >
              Box office
            </a>
            <a
              href="#venues"
              className={cn(
                'transition-colors',
                scrolled ? 'hover:text-[#111111]' : 'hover:text-white'
              )}
            >
              Venues
            </a>
            <a
              href="#organizers"
              className={cn(
                'transition-colors',
                scrolled ? 'hover:text-[#111111]' : 'hover:text-white'
              )}
            >
              Organizers
            </a>
            <a
              href="#faq"
              className={cn(
                'transition-colors',
                scrolled ? 'hover:text-[#111111]' : 'hover:text-white'
              )}
            >
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <Button
              asChild
              variant={scrolled ? 'ghost' : 'outlineLight'}
              size="sm"
            >
              <Link to="/login">Sign in</Link>
            </Button>
            <Button
              asChild
              variant={scrolled ? 'primary' : 'accent'}
              size="sm"
            >
              <Link to="/register">Get passes</Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        {/* 1. Full-Bleed Edge-to-Edge Cinema Hero */}
        <section className="relative flex min-h-[680px] flex-col justify-end overflow-hidden bg-[#0E0E0F] text-white sm:min-h-[760px] lg:min-h-[90vh]">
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
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0E0F] via-[#0E0E0F]/45 to-[#0E0E0F]/30"
          />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 pt-28 sm:px-6 sm:pb-14 lg:px-8">
            <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-7">
                <h1 className="font-editorial text-5xl font-semibold leading-[0.94] tracking-[-0.04em] text-white sm:text-7xl lg:text-[84px]">
                  Live nights,
                  <br />
                  booked cleanly.
                </h1>

                <p className="max-w-lg text-base leading-relaxed text-white/80 sm:text-lg">
                  Direct admission for concerts, theatre premieres, sports
                  finals, and summits — live room capacity, locked checkout
                  totals, and one-click pre-show cancellations.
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

              <div className="space-y-3 lg:col-span-5">
                <p
                  key={heroScene.id}
                  className="animate-text-swap truncate text-xs font-medium text-white/80 lg:text-right"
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
                        <div className="bg-[#0E0E0F]/85 px-2 py-1.5 backdrop-blur-xs">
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

            {/* Clean Architectural Stage Info Rail */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/15 pt-5 text-xs sm:grid-cols-4">
              <div className="min-w-0">
                <p className="text-white/50">Now featuring</p>
                <p
                  key={`ht-${heroScene.id}`}
                  className="animate-text-swap mt-0.5 truncate font-medium text-white"
                >
                  {heroScene.title}
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-white/50">Date & doors</p>
                <p
                  key={`hd-${heroScene.id}`}
                  className="animate-text-swap mt-0.5 truncate font-mono text-white tabular-nums"
                >
                  {heroScene.dateLabel} · {heroScene.time}
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-white/50">Open inventory</p>
                <p
                  key={`hs-${heroScene.id}`}
                  className="animate-number-pop mt-0.5 truncate font-mono text-white tabular-nums"
                >
                  {heroScene.seats} seats available
                </p>
              </div>
              <div className="min-w-0 sm:text-right">
                <p className="text-white/50">Admission</p>
                <p
                  key={`hp-${heroScene.id}`}
                  className="animate-number-pop mt-0.5 truncate font-mono font-semibold text-white tabular-nums"
                >
                  {formatCurrency(heroScene.price)}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Season Magazine Spread + Open-Grid Programme Ledger */}
        <section
          id="lineup"
          className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-editorial text-3xl font-semibold tracking-[-0.03em] text-[#111111] sm:text-5xl">
                On the calendar this season.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#575550] sm:text-base">
                Four rooms, live seat counts, and zero hidden checkout fees.
                Every upcoming date posts exact admission pricing upfront.
              </p>
            </div>
            <Link
              to="/login"
              className="group inline-flex shrink-0 items-center gap-1 text-sm font-medium text-[#111111] transition-colors hover:text-[#FF4D1C]"
            >
              Open live box office
              <ArrowUpRight className="h-4 w-4 transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Asymmetric Featured Magazine Spread */}
          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
            <Link
              to="/login"
              className="group relative flex min-h-[400px] flex-col justify-end overflow-hidden rounded-xl bg-[#111111] p-6 text-white sm:min-h-[460px] sm:p-8 lg:col-span-6"
            >
              <img
                src={featuredPrimary.image}
                alt={featuredPrimary.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0F] via-[#0E0E0F]/35 to-transparent" />
              <div className="relative z-10 flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <span className="inline-block rounded-md bg-white/95 px-2.5 py-1 font-mono text-[11px] font-medium text-[#111111] tabular-nums">
                    {featuredPrimary.month} {featuredPrimary.day} ·{' '}
                    {featuredPrimary.time}
                  </span>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
                    {featuredPrimary.title}
                  </h3>
                  <p className="mt-1 truncate text-sm text-white/75">
                    {featuredPrimary.venue} ·{' '}
                    <span className="font-mono text-xs tabular-nums">
                      {featuredPrimary.seats} seats open
                    </span>
                  </p>
                </div>
                <span className="shrink-0 font-mono text-xl font-semibold text-white tabular-nums">
                  {formatCurrency(featuredPrimary.price)}
                </span>
              </div>
            </Link>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-6 lg:grid-cols-1">
              {featuredSecondary.map((item) => (
                <Link
                  key={item.id}
                  to="/login"
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#E5E2D9] bg-white transition-[border-color,box-shadow] duration-200 hover:border-[#C7C3B8] hover:shadow-[0_14px_30px_-18px_rgba(17,17,17,0.16)] lg:flex-row"
                >
                  <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#111111] lg:aspect-auto lg:w-48">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-2.5 top-2.5 rounded-md bg-white/95 px-2 py-0.5 font-mono text-[10px] font-medium text-[#111111] tabular-nums">
                      {item.month} {item.day}
                    </span>
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#75726B]">
                          {item.label}
                        </p>
                        <h3 className="mt-0.5 truncate text-lg font-semibold tracking-[-0.02em] text-[#111111] transition-colors group-hover:text-[#FF4D1C]">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 truncate text-xs text-[#575550]">
                          {item.venue}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-base font-semibold text-[#111111] tabular-nums">
                        {formatCurrency(item.price)}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-[#EAE7DF] pt-2.5 text-xs">
                      <span className="font-mono text-[#575550] tabular-nums">
                        {item.seats} seats open
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-[#111111] transition-colors group-hover:text-[#FF4D1C]">
                        Reserve
                        <ArrowRight className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Open-Grid Editorial Concert-Hall Programme (Zero Outer Box) */}
          <div className="mt-16 pt-2">
            <div className="flex flex-col justify-between gap-4 border-b border-[#111111] pb-4 sm:flex-row sm:items-end">
              <div>
                <h3 className="font-editorial text-xl font-semibold tracking-[-0.025em] text-[#111111] sm:text-2xl">
                  Upcoming programme
                </h3>
                <p className="mt-0.5 text-xs text-[#575550]">
                  Browse dates across every category before signing in.
                </p>
              </div>

              <div
                role="group"
                aria-label="Filter season programme"
                className="flex flex-wrap gap-1.5"
              >
                {(
                  [
                    { id: 'all', label: 'All rooms' },
                    { id: 'concert', label: 'Concerts' },
                    { id: 'theatre', label: 'Theatre' },
                    { id: 'conference', label: 'Conferences' },
                    { id: 'sports', label: 'Sports' },
                  ] as const
                ).map((tab) => {
                  const active = scheduleFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setScheduleFilter(tab.id)}
                      className={cn(
                        'rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-150',
                        active
                          ? 'border-[#111111] bg-[#111111] text-white'
                          : 'border-[#DDD8CC] bg-transparent text-[#575550] hover:border-[#111111] hover:text-[#111111]'
                      )}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              key={scheduleFilter}
              data-testid="programme-list"
              className="animate-text-swap divide-y divide-[#DDD8CC] border-b border-[#DDD8CC]"
            >
              {visibleSchedule.map((row) => (
                <Link
                  key={row.code}
                  to="/login"
                  className="group grid grid-cols-1 items-center gap-3 px-2 py-4 transition-colors duration-150 hover:bg-white/70 sm:grid-cols-12"
                >
                  <div className="flex items-baseline gap-3 sm:col-span-2">
                    <span className="font-mono text-sm font-semibold text-[#111111] tabular-nums">
                      {row.date}
                    </span>
                    <span className="font-mono text-xs text-[#75726B] tabular-nums">
                      {row.time}
                    </span>
                  </div>

                  <div className="min-w-0 sm:col-span-5">
                    <p className="truncate text-[15px] font-semibold text-[#111111] transition-transform duration-150 ease-out group-hover:translate-x-1">
                      {row.title}
                    </p>
                    <p className="truncate text-xs text-[#575550]">
                      {row.venue} ·{' '}
                      <span className="font-mono text-[11px]">{row.code}</span>
                    </p>
                  </div>

                  <div className="sm:col-span-2 sm:text-right">
                    {row.seats === 0 ? (
                      <span className="inline-block rounded-md bg-[#FEE2E2] px-2 py-0.5 font-mono text-[11px] font-medium text-[#B91C1C]">
                        Sold Out
                      </span>
                    ) : (
                      <span className="font-mono text-xs text-[#575550] tabular-nums">
                        {row.seats} seats open
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:col-span-3 sm:justify-end">
                    <span className="font-mono text-sm font-semibold text-[#111111] tabular-nums">
                      {formatCurrency(row.price)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#111111] transition-colors group-hover:text-[#FF4D1C]">
                      {row.seats === 0 ? 'View' : 'Book'}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Stageshow Interactive Box Office Bento (Single-Surface Crisp Tiles) */}
        <section
          id="passes"
          className="border-y border-[#E5E2D9] bg-white py-20 sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-editorial text-3xl font-semibold tracking-[-0.03em] text-[#111111] sm:text-5xl">
                  Built like a real box office.
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#575550] sm:text-base">
                  Try the live controls below — locked checkout passes,
                  one-click cancellations, visual seat locks, and instant
                  schedule filters.
                </p>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link to="/register">
                  Try with a free account
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
              {/* Tile 1 (7 cols): High-Contrast Digital Pass with Border Beam */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#E5E2D9] bg-[#F7F6F2] p-6 sm:p-7 lg:col-span-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="max-w-sm">
                    <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#111111]">
                      Fixed checkout receipt
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#575550]">
                      Your per-ticket price is captured at checkout and never
                      shifts if event pricing changes later.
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

                {/* High-contrast Obsidian Boarding Pass with orbiting Signal Orange Border Beam */}
                <div className="border-beam-shell mt-6">
                  <div className="overflow-hidden rounded-[13px] bg-[#111111] text-white">
                    <div className="flex items-stretch">
                      <div className="flex w-24 shrink-0 flex-col items-center justify-center border-r border-white/10 bg-[#19191B] px-3 py-6 text-center">
                        <span
                          key={`m-${passScene.id}`}
                          className="animate-text-swap font-mono text-[10px] tracking-[0.16em] text-[#FF4D1C]"
                        >
                          {passScene.month}
                        </span>
                        <span
                          key={`d-${passScene.id}`}
                          className="animate-number-pop mt-0.5 font-mono text-3xl font-semibold leading-none text-white tabular-nums"
                        >
                          {passScene.day}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1 p-5">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            key={`c-${passScene.id}`}
                            className="animate-text-swap truncate font-mono text-[11px] text-white/55"
                          >
                            {passScene.code}
                          </span>
                          <span
                            key={`s-${passScene.id}`}
                            className="animate-number-pop shrink-0 font-mono text-[11px] font-medium text-[#86EFAC] tabular-nums"
                          >
                            {passScene.seats} seats left
                          </span>
                        </div>
                        <h4
                          key={`t-${passScene.id}`}
                          className="animate-text-swap mt-1.5 truncate text-xl font-semibold tracking-[-0.02em] text-white"
                        >
                          {passScene.title}
                        </h4>
                        <p className="mt-1 truncate text-xs text-white/65">
                          {passScene.venue} ·{' '}
                          <span className="font-mono tabular-nums">
                            {passScene.time}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#161618] px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          aria-label="Decrease preview tickets"
                          disabled={previewQty <= 1}
                          onClick={() =>
                            setPreviewQty((q) => Math.max(1, q - 1))
                          }
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:border-white/40 hover:bg-white/10 active:scale-[0.97] disabled:opacity-30"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span
                          key={previewQty}
                          data-testid="preview-qty"
                          className="animate-number-pop min-w-[4.75rem] whitespace-nowrap text-center font-mono text-xs font-medium text-white tabular-nums"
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
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:border-white/40 hover:bg-white/10 active:scale-[0.97] disabled:opacity-30"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-4">
                        <p
                          key={previewTotal}
                          data-testid="preview-total"
                          className="animate-number-pop font-mono text-xl font-semibold text-white tabular-nums"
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

              {/* Tile 2 (5 cols): Interactive Pre-Show Cancellation */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#E5E2D9] bg-[#F7F6F2] p-6 sm:p-7 lg:col-span-5">
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#111111]">
                    Pre-show cancellation
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#575550]">
                    Cancel any confirmed pass before doors open and release its
                    tickets straight back into the venue pool.
                  </p>
                </div>

                <div className="mt-6 rounded-xl border border-[#E5E2D9] bg-white p-5">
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

                  <p className="mt-2 truncate text-base font-semibold text-[#111111]">
                    City Championship Finals
                  </p>
                  <p className="mt-0.5 truncate text-xs text-[#575550]">
                    National Sports Stadium ·{' '}
                    <span className="font-mono tabular-nums">$90.00</span>
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#EAE7DF] pt-3.5">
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
                        'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-150 active:scale-[0.98]',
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

              {/* Tile 3 (5 cols): Live 24-Seat Room Map Capacity Lock */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#E5E2D9] bg-[#F7F6F2] p-6 sm:p-7 lg:col-span-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#111111]">
                      Zero overbooked final rows
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#575550]">
                      Rooms lock the instant final seats fill up so two guests
                      never claim the same seat.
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

                {/* Tactile 24-seat room grid visualization */}
                <div className="mt-6 rounded-xl border border-[#E5E2D9] bg-white p-5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="truncate font-medium text-[#111111]">
                      Harbor Pavilion · Front Floor
                    </span>
                    <span
                      key={capacityRemaining}
                      data-testid="capacity-demo-count"
                      className="animate-number-pop shrink-0 font-mono text-[#575550] tabular-nums"
                    >
                      {50 - capacityRemaining}/50 booked
                    </span>
                  </div>

                  <div
                    aria-hidden="true"
                    className="mt-3.5 grid grid-cols-12 gap-1.5"
                  >
                    {MINI_ROOM_SEATS.map((idx) => {
                      const isFinalTwo = idx >= 22;
                      const isOpen = isFinalTwo && !demoRoomSoldOut;
                      return (
                        <span
                          key={idx}
                          className={cn(
                            'h-5 rounded-[4px] transition-colors duration-200 ease-out',
                            isOpen
                              ? 'bg-[#FF4D1C] ring-2 ring-[#FF4D1C]/25'
                              : isFinalTwo && demoRoomSoldOut
                                ? 'bg-[#111111]'
                                : 'bg-[#E5E2D9]'
                          )}
                        />
                      );
                    })}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#EAE7DF] pt-3.5">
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

              {/* Tile 4 (7 cols): Instant Multi-Filter Search Preview */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#E5E2D9] bg-[#F7F6F2] p-6 sm:p-7 lg:col-span-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="max-w-sm">
                    <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#111111]">
                      Search by venue, date, or budget
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#575550]">
                      Combine category tabs, venue search, date ranges, and
                      price bounds to find the exact night you want.
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1 rounded-lg border border-[#E5E2D9] bg-white p-1">
                    {(
                      [
                        { id: 'all', label: 'All shows' },
                        { id: 'under75', label: 'Under $75' },
                        { id: 'concerts', label: 'Concerts' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setMiniFilter(opt.id)}
                        className={cn(
                          'rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150',
                          miniFilter === opt.id
                            ? 'bg-[#111111] text-white'
                            : 'text-[#575550] hover:text-[#111111]'
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6 overflow-hidden rounded-xl border border-[#E5E2D9] bg-white">
                  <div className="flex items-center justify-between gap-2 border-b border-[#EAE7DF] bg-[#FAF9F6] px-4 py-2.5 text-xs text-[#75726B]">
                    <span className="inline-flex min-w-0 items-center gap-2">
                      <Search className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate font-mono">
                        {miniFilter === 'under75'
                          ? 'GET /api/events/search?maxPrice=75'
                          : miniFilter === 'concerts'
                            ? 'GET /api/events/search?category=concert'
                            : 'GET /api/events'}
                      </span>
                    </span>
                    <span className="shrink-0 font-mono text-[11px] tabular-nums">
                      {miniFilteredEvents.length} matches
                    </span>
                  </div>

                  <div
                    key={miniFilter}
                    className="animate-text-swap divide-y divide-[#EAE7DF]"
                  >
                    {miniFilteredEvents.map((ev) => (
                      <div
                        key={ev.code}
                        className="flex items-center justify-between gap-3 px-4 py-3 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-[#111111]">
                            {ev.title}
                          </p>
                          <p className="truncate text-[#575550]">
                            {ev.venue} ·{' '}
                            <span className="font-mono">{ev.date}</span>
                          </p>
                        </div>
                        <span className="shrink-0 font-mono text-sm font-semibold text-[#111111] tabular-nums">
                          {formatCurrency(ev.price)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Full-Bleed Dark Editorial Venue Gallery */}
        <section id="venues" className="bg-[#0E0E0F] py-20 text-white sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="font-editorial text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
                Four rooms. One box office.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-base">
                Every venue brings its own acoustics, sightlines, and crowd
                energy. Select a room to preview its upcoming stage.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-5">
                {SCENES.map((room) => {
                  const selected = room.id === venueScene.id;
                  return (
                    <button
                      key={room.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setVenueSceneId(room.id)}
                      className={cn(
                        'group relative flex w-full flex-col py-5 pl-4 text-left transition-colors duration-150',
                        selected
                          ? 'text-white'
                          : 'text-white/50 hover:text-white/85'
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute bottom-4 left-0 top-4 w-0.5 rounded-full transition-colors duration-200',
                          selected ? 'bg-[#FF4D1C]' : 'bg-transparent'
                        )}
                      />
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-lg font-semibold tracking-[-0.02em]">
                          {room.venue}
                        </span>
                        <span className="font-mono text-xs text-white/45">
                          {room.label}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-white/65">
                        {room.roomNote}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-4 lg:col-span-7">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/12 bg-[#161618] shadow-[0_32px_70px_-30px_rgba(0,0,0,0.9)]">
                  {SCENES.map((room) => (
                    <img
                      key={room.id}
                      src={room.image}
                      alt={room.venue}
                      loading="lazy"
                      className={cn(
                        'absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ease-out',
                        room.id === venueScene.id ? 'opacity-100' : 'opacity-0'
                      )}
                    />
                  ))}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0F]/90 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5 sm:p-7">
                    <div
                      key={venueScene.id}
                      className="animate-text-swap min-w-0"
                    >
                      <p className="font-mono text-xs text-white/65">
                        Next on stage · {venueScene.dateLabel} ·{' '}
                        {venueScene.time}
                      </p>
                      <h3 className="mt-1 text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
                        {venueScene.title}
                      </h3>
                    </div>

                    <Button asChild variant="accent" size="sm">
                      <Link to="/login">
                        Browse room
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>
                </div>

                {/* Architectural Room Spec Dossier Strip */}
                <div className="grid grid-cols-3 gap-4 rounded-xl border border-white/10 bg-[#151517] px-5 py-4 text-xs">
                  <div className="min-w-0">
                    <p className="text-white/45">Seating format</p>
                    <p
                      key={`vf-${venueScene.id}`}
                      className="animate-text-swap mt-0.5 truncate font-medium text-white"
                    >
                      {venueScene.format}
                    </p>
                  </div>
                  <div className="min-w-0">
                    <p className="text-white/45">Open seats</p>
                    <p
                      key={`vs-${venueScene.id}`}
                      className="animate-number-pop mt-0.5 truncate font-mono font-semibold text-white tabular-nums"
                    >
                      {venueScene.seats} available
                    </p>
                  </div>
                  <div className="min-w-0 text-right">
                    <p className="text-white/45">Admission</p>
                    <p
                      key={`vp-${venueScene.id}`}
                      className="animate-number-pop mt-0.5 truncate font-mono font-semibold text-white tabular-nums"
                    >
                      {formatCurrency(venueScene.price)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Organizer Admin Studio Showcase (Dark-Chrome Interactive Studio Window) */}
        <section
          id="organizers"
          className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
        >
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-6 lg:col-span-5">
              <h2 className="font-editorial text-3xl font-semibold leading-[1.04] tracking-[-0.03em] text-[#111111] sm:text-5xl">
                Built for promoters and venue teams.
              </h2>
              <p className="text-sm leading-relaxed text-[#575550] sm:text-base">
                Admin Studio gives organizers a reliable inventory ledger to
                launch events, release extra seating blocks, and keep active
                customer bookings safe.
              </p>

              <ul className="divide-y divide-[#DDD8CC] border-y border-[#DDD8CC]">
                <li className="py-4">
                  <p className="text-sm font-semibold text-[#111111]">
                    Unique event codes
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#575550]">
                    Every show enforces a distinct code so box-office manifests
                    never collide across seasons.
                  </p>
                </li>
                <li className="py-4">
                  <p className="text-sm font-semibold text-[#111111]">
                    Atomic seat block releases
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#575550]">
                    Add balcony or overflow seats cleanly without interrupting
                    guests checking out right now.
                  </p>
                </li>
                <li className="py-4">
                  <p className="text-sm font-semibold text-[#111111]">
                    Protected order history
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#575550]">
                    Events with existing bookings reject accidental deletion so
                    every guest pass remains intact.
                  </p>
                </li>
              </ul>

              <div>
                <Button asChild size="md">
                  <Link to="/login">
                    Open Admin Studio
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Interactive Dark-Chrome Studio Window */}
            <div className="lg:col-span-7">
              <div className="bento-surface overflow-hidden rounded-2xl border border-[#E5E2D9] bg-white">
                {/* Dark Studio Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 bg-[#111111] px-5 py-3.5 text-white">
                  <div className="flex items-center gap-3">
                    <span className="font-editorial text-sm font-semibold">
                      Admin Studio
                    </span>
                    <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[11px] text-white/75">
                      /admin
                    </span>
                  </div>

                  <div className="flex items-center gap-4 font-mono text-[11px] text-white/70 tabular-nums">
                    <span>
                      Open seats:{' '}
                      <strong
                        key={adminTotalOpenSeats}
                        data-testid="admin-total-open"
                        className="animate-number-pop inline-block text-white"
                      >
                        {adminTotalOpenSeats}
                      </strong>
                    </span>
                    {(demoAdminSeats > 120 || demoDeleteBlocked) && (
                      <button
                        type="button"
                        onClick={() => {
                          setDemoAdminSeats(120);
                          setDemoDeleteBlocked(false);
                        }}
                        className="text-white/60 transition-colors hover:text-white"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                </div>

                {/* Live Rows */}
                <div className="divide-y divide-[#EAE7DF]">
                  <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                    <div className="min-w-0">
                      <span className="inline-block rounded-md bg-[#F3F1EB] px-2 py-0.5 font-mono text-[11px] text-[#575550]">
                        CONC-2027-01
                      </span>
                      <p className="mt-1 truncate text-sm font-semibold text-[#111111]">
                        Midnight Echoes Live Concert
                      </p>
                      <p className="truncate text-xs text-[#575550]">
                        Grand Arena Auditorium ·{' '}
                        <span className="font-mono">$79.50</span>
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
                        className="rounded-lg border border-[#D8D4CA] bg-white px-3 py-1.5 font-mono text-xs font-medium text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white active:scale-[0.97]"
                      >
                        +50 seats
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                    <div className="min-w-0">
                      <span className="inline-block rounded-md bg-[#F3F1EB] px-2 py-0.5 font-mono text-[11px] text-[#575550]">
                        CONF-2027-01
                      </span>
                      <p className="mt-1 truncate text-sm font-semibold text-[#111111]">
                        Full-Stack Engineering Summit
                      </p>
                      <p className="truncate text-xs text-[#575550]">
                        Metro Convention Center ·{' '}
                        <span className="font-mono">$199.00</span>
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-sm font-semibold text-[#111111] tabular-nums">
                      250 seats
                    </span>
                  </div>

                  <div className="px-5 py-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="min-w-0">
                        <span className="inline-block rounded-md bg-[#F3F1EB] px-2 py-0.5 font-mono text-[11px] text-[#575550]">
                          SPRT-2027-01
                        </span>
                        <p className="mt-1 truncate text-sm font-semibold text-[#111111]">
                          City Championship Finals
                        </p>
                        <p className="truncate text-xs text-[#575550]">
                          National Sports Stadium ·{' '}
                          <span className="font-mono">$45.00</span>
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setDemoDeleteBlocked(true)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#FECACA] bg-white px-3 py-1.5 text-xs font-medium text-[#B91C1C] transition-colors hover:bg-[#FEF2F2] active:scale-[0.98]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Test delete guard
                      </button>
                    </div>

                    <div
                      className="panel-reveal"
                      data-open={demoDeleteBlocked}
                    >
                      <div>
                        <div
                          data-testid="admin-delete-guard-alert"
                          className="mt-3 flex items-center gap-2 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-xs text-[#991B1B]"
                        >
                          <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                          <span>
                            <strong>409 Conflict:</strong> Cannot delete an
                            event with existing bookings. Guest history stays
                            protected.
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Guest Journey + Interactive Box Office FAQ */}
        <section
          id="faq"
          className="border-t border-[#E5E2D9] bg-white py-20 sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Editorial 3-Step Guest Rhythm */}
            <div className="grid grid-cols-1 gap-8 border-b border-[#EAE7DF] pb-16 md:grid-cols-3">
              {JOURNEY_STEPS.map((item) => (
                <div
                  key={item.label}
                  className="border-t-2 border-[#111111] pt-5"
                >
                  <p className="font-mono text-xs font-medium text-[#FF4D1C]">
                    {item.label}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold tracking-[-0.025em] text-[#111111]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#575550]">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>

            {/* Interactive FAQ Accordion */}
            <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="font-editorial text-3xl font-semibold tracking-[-0.03em] text-[#111111] sm:text-4xl">
                  Box office questions.
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#575550]">
                  Straightforward rules for reservations, locked pricing,
                  cancellations, and venue inventory.
                </p>
              </div>

              <div className="divide-y divide-[#EAE7DF] border-y border-[#EAE7DF] lg:col-span-8">
                {FAQS.map((item, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={item.q}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left text-[15px] font-semibold text-[#111111] transition-colors hover:text-[#FF4D1C]"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={cn(
                            'h-4 w-4 shrink-0 text-[#75726B] transition-transform duration-200 ease-out',
                            isOpen && 'rotate-180 text-[#111111]'
                          )}
                        />
                      </button>

                      <div className="panel-reveal" data-open={isOpen}>
                        <div>
                          <p className="pb-5 pr-8 text-sm leading-relaxed text-[#575550]">
                            {item.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 7. Full-Bleed Obsidian Curtain CTA + Integrated Dark Editorial Footer */}
        <section className="relative overflow-hidden bg-[#0E0E0F] text-white">
          <div className="relative border-b border-white/10">
            <img
              src="/images/theatre.jpg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-35"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0E0E0F] via-[#0E0E0F]/80 to-[#0E0E0F]/35"
            />

            <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
              <div className="max-w-2xl space-y-6">
                <h2 className="font-editorial text-4xl font-semibold leading-[0.98] tracking-[-0.035em] text-white sm:text-6xl">
                  Your next front-row night starts here.
                </h2>
                <p className="max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">
                  Create your free account in seconds to explore live upcoming
                  concerts, plays, engineering summits, and championship
                  fixtures.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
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
            </div>
          </div>

          <footer className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Link
                  to="/"
                  className="font-editorial text-lg font-semibold tracking-[-0.03em] text-white"
                >
                  StagePass
                </Link>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/60">
                  Direct event ticketing built for concerts, theatre premieres,
                  engineering summits, and championship nights — with locked
                  pricing and live room capacity.
                </p>
              </div>

              <div className="lg:col-span-2">
                <h3 className="text-xs font-semibold text-white">Explore</h3>
                <ul className="mt-3.5 space-y-2.5 text-sm text-white/60">
                  <li>
                    <a
                      href="#lineup"
                      className="transition-colors hover:text-white"
                    >
                      Season Calendar
                    </a>
                  </li>
                  <li>
                    <a
                      href="#passes"
                      className="transition-colors hover:text-white"
                    >
                      Box Office Preview
                    </a>
                  </li>
                  <li>
                    <a
                      href="#venues"
                      className="transition-colors hover:text-white"
                    >
                      Featured Venues
                    </a>
                  </li>
                  <li>
                    <a
                      href="#faq"
                      className="transition-colors hover:text-white"
                    >
                      Box Office FAQ
                    </a>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-3">
                <h3 className="text-xs font-semibold text-white">Box Office</h3>
                <ul className="mt-3.5 space-y-2.5 text-sm text-white/60">
                  <li>
                    <Link
                      to="/login"
                      className="transition-colors hover:text-white"
                    >
                      Upcoming Events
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
                      Admin Studio
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-2">
                <h3 className="text-xs font-semibold text-white">Account</h3>
                <ul className="mt-3.5 space-y-2.5 text-sm text-white/60">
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
                      className="transition-colors hover:text-[#FF4D1C]"
                    >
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
          </footer>
        </section>
      </main>
    </div>
  );
}
