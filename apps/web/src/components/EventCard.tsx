import { Clock, MapPin, Ticket } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { EventItem } from '@/lib/api';
import {
  cn,
  formatCurrency,
  formatEventDate,
  getCategoryImage,
  isEventStarted,
} from '@/lib/utils';

interface EventCardProps {
  event: EventItem;
  onBook: (event: EventItem) => void;
}

export function EventCard({ event, onBook }: EventCardProps) {
  const started = isEventStarted(event.dateTime);
  const soldOut = event.seatsAvailable === 0;
  const lowSeats = !soldOut && !started && event.seatsAvailable <= 10;
  const disabled = started || soldOut;
  const { monthShort, dayNum, weekdayShort, timeLabel } = formatEventDate(
    event.dateTime
  );
  const coverImage = getCategoryImage(event.category);

  return (
    <article
      className={cn(
        'group relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#E5E2D9] bg-white transition-[border-color,box-shadow] duration-200 ease-out',
        !disabled &&
          'hover:border-[#C7C3B8] hover:shadow-[0_14px_30px_-18px_rgba(17,17,17,0.18)]',
        disabled && 'bg-[#FAF9F6]'
      )}
    >
      <div>
        <div className="relative h-40 w-full overflow-hidden bg-[#111111]">
          <img
            src={coverImage}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className={cn(
              'h-full w-full object-cover transition-transform duration-500 ease-out',
              !disabled && 'group-hover:scale-[1.03]',
              disabled && 'grayscale opacity-55'
            )}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-[#111111]/20 to-[#111111]/25" />

          <div className="absolute left-3 top-3 rounded-md bg-white/95 px-2 py-0.5 font-mono text-[11px] font-medium text-[#111111] shadow-2xs tabular-nums">
            {monthShort} {dayNum} · {weekdayShort}
          </div>

          <span
            className={cn(
              'absolute right-3 top-3 rounded-md px-2 py-0.5 font-mono text-[11px] font-medium backdrop-blur-sm tabular-nums',
              started
                ? 'bg-[#111111]/80 text-white/75'
                : soldOut
                  ? 'bg-[#DC2626]/95 text-white'
                  : lowSeats
                    ? 'bg-[#B45309]/95 text-white'
                    : 'bg-[#111111]/80 text-white'
            )}
          >
            {started
              ? 'Event Started'
              : soldOut
                ? 'Sold Out'
                : lowSeats
                  ? `${event.seatsAvailable} left`
                  : `${event.seatsAvailable} seats`}
          </span>

          <p className="absolute bottom-2.5 left-3 right-3 truncate font-mono text-[10px] uppercase tracking-[0.12em] text-white/80">
            {event.eventCode} · {event.category}
          </p>
        </div>

        <div className="p-5">
          <h3
            title={event.name}
            className="line-clamp-2 min-h-[2.75rem] text-[17px] font-semibold leading-snug tracking-[-0.02em] text-[#111111]"
          >
            {event.name}
          </h3>

          <dl className="mt-2.5 space-y-1.5 text-xs text-[#575550]">
            <div className="flex min-w-0 items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#86837C]" />
              <dd title={event.venue} className="min-w-0 truncate">
                {event.venue}
              </dd>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 shrink-0 text-[#86837C]" />
              <dd className="font-mono tabular-nums">{timeLabel}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-[#EAE7DF] px-5 py-3.5">
        <div className="min-w-0">
          <p className="text-[11px] font-medium text-[#75726B]">Admission</p>
          <p className="truncate font-mono text-lg font-semibold tracking-tight text-[#111111] tabular-nums">
            {formatCurrency(event.ticketPrice)}
          </p>
        </div>

        <Button
          type="button"
          onClick={() => onBook(event)}
          disabled={disabled}
          variant={disabled ? 'outline' : 'accent'}
          size="md"
          className="shrink-0"
        >
          <Ticket className="h-3.5 w-3.5" />
          {started ? 'Event Started' : soldOut ? 'Sold Out' : 'Book'}
        </Button>
      </div>
    </article>
  );
}
