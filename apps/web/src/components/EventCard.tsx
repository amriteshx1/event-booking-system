import { Clock, MapPin, Ticket } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { EventItem } from '@/lib/api';
import { cn, formatCurrency, formatEventDate, isEventStarted } from '@/lib/utils';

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

  return (
    <article
      className={cn(
        'group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE2E8] bg-white transition-all duration-200 ease-out',
        !disabled &&
          'hover:-translate-y-0.5 hover:border-[#B6C4D1] hover:shadow-[0_14px_30px_-14px_rgba(12,24,33,0.16)]',
        disabled && 'bg-[#FAFBFD]'
      )}
    >
      <div className="p-5">
        <div className="flex items-start gap-4">
          <div
            className={cn(
              'flex w-14 shrink-0 flex-col items-center justify-center rounded-xl border py-2 text-center',
              disabled
                ? 'border-[#E2E8EE] bg-[#F0F3F6] text-[#64748B]'
                : 'border-[#DCE2E8] bg-[#F4F6F8] text-[#0C1821]'
            )}
          >
            <span
              className={cn(
                'font-mono text-[10px] font-semibold tracking-[0.14em]',
                disabled ? 'text-[#788999]' : 'text-[#0F766E]'
              )}
            >
              {monthShort}
            </span>
            <span className="mt-0.5 font-[var(--font-display)] text-2xl font-bold leading-none tabular-nums">
              {dayNum}
            </span>
            <span className="mt-1 font-mono text-[10px] text-[#788999]">
              {weekdayShort}
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <p className="min-w-0 truncate font-mono text-[11px] font-medium text-[#64748B]">
                <span className="text-[#334155]">{event.eventCode}</span>
                <span className="mx-1 text-[#CBD5DF]">·</span>
                <span className="capitalize">{event.category}</span>
              </p>

              <span
                className={cn(
                  'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-semibold tabular-nums',
                  started
                    ? 'text-[#64748B]'
                    : soldOut
                      ? 'text-[#BE123C]'
                      : lowSeats
                        ? 'text-[#B45309]'
                        : 'text-[#15803D]'
                )}
              >
                <span
                  className={cn(
                    'h-1.5 w-1.5 rounded-full',
                    started
                      ? 'bg-[#94A3B8]'
                      : soldOut
                        ? 'bg-[#BE123C]'
                        : lowSeats
                          ? 'bg-[#D97706]'
                          : 'bg-[#16A34A]'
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
            </div>

            <h3 className="mt-2 text-lg font-bold leading-snug tracking-[-0.015em] text-[#0C1821]">
              {event.name}
            </h3>

            <dl className="mt-3 space-y-1.5 text-xs text-[#4B5C6B]">
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#788999]" />
                <dd className="truncate">{event.venue}</dd>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 shrink-0 text-[#788999]" />
                <dd className="font-mono tabular-nums">{timeLabel}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Ticket-stub perforated tear line with side cutouts */}
      <div className="relative flex items-center justify-between gap-4 border-t border-dashed border-[#D3DCE4] px-5 py-4">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-2.5 -top-2.5 h-5 w-5 rounded-full border border-[#DCE2E8] bg-[#F4F6F8]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-2.5 -top-2.5 h-5 w-5 rounded-full border border-[#DCE2E8] bg-[#F4F6F8]"
        />

        <div>
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#788999]">
            Admission
          </p>
          <p className="font-mono text-lg font-semibold tracking-tight text-[#0C1821] tabular-nums">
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
          <Ticket className="h-4 w-4" />
          {started ? 'Event Started' : soldOut ? 'Sold Out' : 'Book'}
        </Button>
      </div>
    </article>
  );
}
