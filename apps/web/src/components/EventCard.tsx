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

/**
 * One row of the programme. Rendered as a ruled row (not a boxed card) so the
 * list reads like a printed schedule and every row sizes to its own content.
 */
export function EventCard({ event, onBook }: EventCardProps) {
  const started = isEventStarted(event.dateTime);
  const soldOut = event.seatsAvailable === 0;
  const lowSeats = !soldOut && !started && event.seatsAvailable <= 10;
  const disabled = started || soldOut;
  const { monthShort, dayNum, weekdayShort, timeLabel } = formatEventDate(
    event.dateTime
  );

  const availability = started
    ? 'Underway'
    : soldOut
      ? 'No seats left'
      : lowSeats
        ? `Only ${event.seatsAvailable} left`
        : `${event.seatsAvailable} seats open`;

  return (
    <article
      className={cn(
        'group grid grid-cols-[4.25rem_1fr] items-start gap-x-5 gap-y-4 border-b border-[#DDD8CC] py-6 transition-colors duration-150 md:grid-cols-[5rem_7.5rem_1fr_9rem_auto] md:items-center md:gap-x-7',
        !disabled && 'hover:bg-white/60'
      )}
    >
      <div className="leading-none">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6B675D]">
          {monthShort}
        </p>
        <p className="mt-1 font-editorial text-[44px] font-semibold tracking-[-0.04em] tabular-nums text-[#111111]">
          {dayNum}
        </p>
        <p className="mt-1 font-mono text-[11px] text-[#6B675D]">
          {weekdayShort}
        </p>
      </div>

      <div className="hidden overflow-hidden rounded-[3px] bg-[#111111] md:block">
        <img
          src={getCategoryImage(event.category)}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className={cn(
            'aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out',
            disabled ? 'opacity-50 grayscale' : 'group-hover:scale-[1.04]'
          )}
        />
      </div>

      <div className="min-w-0">
        <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6B675D]">
          {event.category} · {event.eventCode}
        </p>
        <h3
          title={event.name}
          className={cn(
            'mt-1 line-clamp-2 text-xl font-semibold leading-tight tracking-[-0.025em] text-[#111111] sm:text-2xl',
            soldOut && 'text-[#8B877B] line-through decoration-1'
          )}
        >
          {event.name}
        </h3>
        <p className="mt-1 truncate text-sm text-[#575550]">
          {event.venue}
          <span className="mx-1.5 text-[#B8B3A6]">/</span>
          <span className="font-mono text-xs tabular-nums">{timeLabel}</span>
        </p>
      </div>

      <div
        className={cn(
          'col-start-2 text-sm md:col-start-auto md:text-right',
          lowSeats ? 'font-medium text-[#B45309]' : 'text-[#575550]'
        )}
      >
        <p className="font-mono text-xs tabular-nums">{availability}</p>
        {event.discountPercentage > 0 ? (
          <div className="mt-0.5 space-y-0.5">
            <p className="font-mono text-lg font-semibold tabular-nums text-[#111111]">
              {formatCurrency(event.discountedPrice)}
            </p>
            <p className="font-mono text-[11px] tabular-nums text-[#6B675D]">
              <span className="line-through">
                {formatCurrency(event.ticketPrice)}
              </span>{' '}
              <span className="font-semibold text-[#FF4D1C]">
                {event.discountPercentage}% off
              </span>
            </p>
          </div>
        ) : (
          <p className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-[#111111]">
            {formatCurrency(event.ticketPrice)}
          </p>
        )}
      </div>

      <div className="col-start-2 md:col-start-auto">
        <Button
          type="button"
          onClick={() => onBook(event)}
          disabled={disabled}
          variant={disabled ? 'outline' : 'primary'}
          size="md"
          className="min-w-[8.5rem]"
        >
          {started ? 'Event Started' : soldOut ? 'Sold Out' : 'Book'}
        </Button>
      </div>
    </article>
  );
}
