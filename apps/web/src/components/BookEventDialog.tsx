import { AlertCircle, Loader2, Minus, Plus } from 'lucide-react';
import * as React from 'react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ApiError, bookingsApi, type EventItem } from '@/lib/api';
import { formatCurrency, formatEventDate } from '@/lib/utils';

interface BookEventDialogProps {
  event: EventItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onBooked: (eventId: string, remainingSeats: number) => void;
}

export function BookEventDialog({
  event,
  open,
  onOpenChange,
  onBooked,
}: BookEventDialogProps) {
  const [ticketCount, setTicketCount] = React.useState(1);
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (open) {
      setTicketCount(1);
      setError(null);
    }
  }, [open, event?.id]);

  if (!event) return null;

  const maxSeats = event.seatsAvailable;
  const effectiveUnitPrice = event.discountedPrice ?? event.ticketPrice;
  const hasDiscount = (event.discountPercentage ?? 0) > 0;
  const totalPrice =
    (Math.round(effectiveUnitPrice * 100) * Math.max(0, ticketCount)) / 100;
  const { fullLabel } = formatEventDate(event.dateTime);

  function handleNumericChange(raw: string) {
    setError(null);
    const parsed = Number.parseInt(raw, 10);
    if (Number.isNaN(parsed)) {
      setTicketCount(0);
      return;
    }
    setTicketCount(parsed);
  }

  async function handleConfirm(e: React.FormEvent) {
    e.preventDefault();
    if (!event) return;
    setError(null);

    if (!Number.isInteger(ticketCount) || ticketCount < 1) {
      setError('Please select at least 1 whole ticket.');
      return;
    }
    if (ticketCount > maxSeats) {
      setError(`Only ${maxSeats} seat(s) are currently available.`);
      return;
    }

    setSubmitting(true);
    try {
      const result = await bookingsApi.book(event.id, ticketCount);
      toast.success(
        `Booked ${ticketCount} ${ticketCount === 1 ? 'ticket' : 'tickets'} for ${event.name}`
      );
      onBooked(event.id, result.event.seatsAvailable);
      onOpenChange(false);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Booking could not be completed. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <div className="mb-1 flex items-center gap-2">
            <Badge variant="mono">{event.eventCode}</Badge>
            <Badge variant="neutral" className="capitalize">
              {event.category}
            </Badge>
          </div>
          <DialogTitle className="line-clamp-2 break-words">
            Book tickets — {event.name}
          </DialogTitle>
          <DialogDescription className="truncate">
            {event.venue} · {fullLabel}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleConfirm} className="space-y-5">
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-lg border border-[#F5C2CE] bg-[#FFF1F4] px-3.5 py-2.5 text-sm text-[#9F1239]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="ticket-quantity">Number of tickets</Label>
              <span className="text-xs font-medium text-[#4B5C6B] tabular-nums">
                {maxSeats} available
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Decrease tickets"
                disabled={ticketCount <= 1 || submitting}
                onClick={() => {
                  setError(null);
                  setTicketCount((c) => Math.max(1, c - 1));
                }}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <Input
                id="ticket-quantity"
                type="number"
                min={1}
                max={maxSeats}
                step={1}
                value={ticketCount === 0 ? '' : ticketCount}
                onChange={(e) => handleNumericChange(e.target.value)}
                className="text-center font-mono text-base font-semibold tabular-nums"
              />
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Increase tickets"
                disabled={ticketCount >= maxSeats || submitting}
                onClick={() => {
                  setError(null);
                  setTicketCount((c) => Math.min(maxSeats, c + 1));
                }}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="rounded-md border border-[#E4E4E7] bg-white p-4">
            {hasDiscount && (
              <div className="mb-1.5 flex items-center justify-between text-xs text-[#6B675D]">
                <span>Original price</span>
                <span className="font-mono tabular-nums">
                  <span className="line-through">
                    {formatCurrency(event.ticketPrice)}
                  </span>{' '}
                  <span className="font-semibold text-[#FF4D1C]">
                    ({event.discountPercentage}% off)
                  </span>
                </span>
              </div>
            )}
            <div className="flex items-center justify-between text-sm text-[#575550]">
              <span>{hasDiscount ? 'Discounted unit price' : 'Unit price'}</span>
              <span className="font-mono tabular-nums">
                {formatCurrency(effectiveUnitPrice)} ×{' '}
                {Math.max(0, ticketCount)}
              </span>
            </div>
            <div className="mt-2.5 flex items-center justify-between border-t border-[#EAE7DF] pt-2.5">
              <span className="text-sm font-semibold text-[#111111]">Total</span>
              <span
                key={totalPrice}
                data-testid="booking-total-price"
                className="animate-number-pop inline-block font-mono text-xl font-semibold text-[#111111] tabular-nums"
              >
                {formatCurrency(totalPrice)}
              </span>
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={submitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={submitting || maxSeats === 0}>
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Confirming...
                </>
              ) : (
                `Confirm booking (${formatCurrency(totalPrice)})`
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
