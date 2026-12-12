import { Calendar, Clock, MapPin, Ticket } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { EventItem } from '@/lib/api';
import { formatCurrency, formatEventDate, isEventStarted } from '@/lib/utils';

interface EventCardProps {
  event: EventItem;
  onBook: (event: EventItem) => void;
}

export function EventCard({ event, onBook }: EventCardProps) {
  const started = isEventStarted(event.dateTime);
  const soldOut = event.seatsAvailable === 0;
  const lowSeats = !soldOut && !started && event.seatsAvailable <= 10;
  const disabled = started || soldOut;
  const { dateLabel, timeLabel } = formatEventDate(event.dateTime);

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-[#DCE2E8] bg-white transition-all duration-150 hover:border-[#B6C4D1] hover:shadow-sm">
      <div className="p-5">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Badge variant="mono">{event.eventCode}</Badge>
            <Badge variant="neutral" className="capitalize">
              {event.category}
            </Badge>
          </div>

          {started ? (
            <Badge variant="neutral">Event Started</Badge>
          ) : soldOut ? (
            <Badge variant="danger">Sold Out</Badge>
          ) : lowSeats ? (
            <Badge variant="warning" className="tabular-nums">
              {event.seatsAvailable} left
            </Badge>
          ) : (
            <Badge variant="success" className="tabular-nums">
              {event.seatsAvailable} seats
            </Badge>
          )}
        </div>

        <h3 className="text-lg font-bold leading-snug tracking-tight text-[#0C1821]">
          {event.name}
        </h3>

        <dl className="mt-3.5 space-y-2 text-sm text-[#4B5C6B]">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-[#788999]" />
            <dd className="truncate">{event.venue}</dd>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 shrink-0 text-[#788999]" />
              <dd className="tabular-nums">{dateLabel}</dd>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 shrink-0 text-[#788999]" />
              <dd className="tabular-nums">{timeLabel}</dd>
            </div>
          </div>
        </dl>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-dashed border-[#DCE2E8] px-5 py-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#788999]">
            Ticket price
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
