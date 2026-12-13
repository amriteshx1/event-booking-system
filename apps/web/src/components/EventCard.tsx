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
        'group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E5E0] bg-white transition-all duration-300 ease-out',
        !disabled &&
          'hover:-translate-y-0.5 hover:border-[#C4C4BC] hover:shadow-[0_18px_40px_-20px_rgba(9,9,11,0.18)]',
        disabled && 'bg-[#FAF9F6]'
      )}
    >
      <div>
        {/* Editorial Photographic Poster Strip */}
        <div className="relative h-36 w-full overflow-hidden bg-[#09090B]">
          <img
            src={coverImage}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className={cn(
              'h-full w-full object-cover transition-transform duration-700 ease-out',
              !disabled && 'group-hover:scale-[1.04]',
              disabled && 'grayscale opacity-55'
            )}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/85 via-[#09090B]/20 to-[#09090B]/30" />

          <div className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-2.5 py-1 font-mono text-[11px] font-medium text-[#09090B] shadow-2xs tabular-nums">
            {monthShort} {dayNum} · {weekdayShort}
          </div>

          <span
            className={cn(
              'absolute right-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium backdrop-blur-sm tabular-nums',
              started
                ? 'bg-[#09090B]/75 text-white/75'
                : soldOut
                  ? 'bg-[#DC2626]/90 text-white'
                  : lowSeats
                    ? 'bg-[#B45309]/90 text-white'
                    : 'bg-[#09090B]/75 text-[#86EFAC]'
            )}
          >
            <span
              className={cn(
                'h-1.5 w-1.5 rounded-full',
                started
                  ? 'bg-white/50'
                  : soldOut
                    ? 'bg-white'
                    : lowSeats
                      ? 'bg-[#FDE68A]'
                      : 'bg-[#4ADE80]'
              )}
            />
            {started
              ? 'Event Started'
              : soldOut
                ? 'Sold Out'
                : lowSeats
                  ? `${event.seatsAvailable} left`
                  : `${event.seatsAvailable} seats`}
          </span>

          <p className="absolute bottom-3 left-3.5 right-3.5 truncate font-mono text-[10px] uppercase tracking-[0.16em] text-white/80">
            {event.eventCode} · {event.category}
          </p>
        </div>

        {/* Event Details */}
        <div className="p-5">
          <h3 className="text-lg font-semibold leading-snug tracking-[-0.015em] text-[#09090B]">
            {event.name}
          </h3>

          <dl className="mt-3 space-y-1.5 text-xs text-[#52525B]">
            <div className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#71717A]" />
              <dd className="truncate">{event.venue}</dd>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 shrink-0 text-[#71717A]" />
              <dd className="font-mono tabular-nums">{timeLabel}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Perforated Admission Stub */}
      <div className="relative flex items-center justify-between gap-4 border-t border-dashed border-[#DCDCD5] px-5 py-4">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-2.5 -top-2.5 h-5 w-5 rounded-full border border-[#E5E5E0] bg-[#FAF9F6]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-2.5 -top-2.5 h-5 w-5 rounded-full border border-[#E5E5E0] bg-[#FAF9F6]"
        />

        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
            Admission
          </p>
          <p className="font-mono text-lg font-semibold tracking-tight text-[#09090B] tabular-nums">
            {formatCurrency(event.ticketPrice)}
          </p>
        </div>

        <Button
          type="button"
          onClick={() => onBook(event)}
          disabled={disabled}
          variant={disabled ? 'outline' : 'primary'}
          size="md"
        >
          <Ticket className="h-3.5 w-3.5" />
          {started ? 'Event Started' : soldOut ? 'Sold Out' : 'Book'}
        </Button>
      </div>
    </article>
  );
}
