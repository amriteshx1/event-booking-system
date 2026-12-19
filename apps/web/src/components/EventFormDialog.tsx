import { AlertCircle, Loader2 } from 'lucide-react';
import * as React from 'react';
import { toast } from 'sonner';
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
import { ApiError, type EventItem, eventsApi } from '@/lib/api';
import { formatCurrency, toDateTimeLocalValue } from '@/lib/utils';

const CATEGORY_PRESETS = ['concert', 'conference', 'sports', 'theatre'];

interface EventFormDialogProps {
  mode: 'create' | 'edit';
  event?: EventItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSaved: (saved: EventItem, mode: 'create' | 'edit') => void;
}

export function EventFormDialog({
  mode,
  event,
  open,
  onOpenChange,
  onSaved,
}: EventFormDialogProps) {
  const [eventCode, setEventCode] = React.useState('');
  const [name, setName] = React.useState('');
  const [venue, setVenue] = React.useState('');
  const [category, setCategory] = React.useState('concert');
  const [dateTime, setDateTime] = React.useState('');
  const [ticketPrice, setTicketPrice] = React.useState('');
  const [discountPercentage, setDiscountPercentage] = React.useState('0');
  const [seatsAvailable, setSeatsAvailable] = React.useState('100');
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!open) return;
    setError(null);
    if (mode === 'edit' && event) {
      setEventCode(event.eventCode);
      setName(event.name);
      setVenue(event.venue);
      setCategory(event.category);
      setDateTime(toDateTimeLocalValue(event.dateTime));
      setTicketPrice(event.ticketPrice.toFixed(2));
      setDiscountPercentage(String(event.discountPercentage ?? 0));
    } else {
      setEventCode('');
      setName('');
      setVenue('');
      setCategory('concert');
      const nextWeek = new Date(Date.now() + 7 * 24 * 3600 * 1000);
      nextWeek.setMinutes(0, 0, 0);
      setDateTime(toDateTimeLocalValue(nextWeek.toISOString()));
      setTicketPrice('50.00');
      setDiscountPercentage('0');
      setSeatsAvailable('100');
    }
  }, [open, mode, event]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const parsedPrice = Number(ticketPrice);
    if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
      setError('Ticket price must be a non-negative number.');
      return;
    }

    const parsedDiscount =
      discountPercentage.trim() === '' ? 0 : Number(discountPercentage);
    if (
      !Number.isFinite(parsedDiscount) ||
      parsedDiscount < 0 ||
      parsedDiscount > 100
    ) {
      setError('Discount percentage must be between 0 and 100.');
      return;
    }
    if (Math.abs(parsedDiscount * 100 - Math.round(parsedDiscount * 100)) > 1e-6) {
      setError('Discount percentage can have at most 2 decimal places.');
      return;
    }

    if (!dateTime || Number.isNaN(Date.parse(dateTime))) {
      setError('Please enter a valid event date and time.');
      return;
    }

    const isoDateTime = new Date(dateTime).toISOString();

    setSubmitting(true);
    try {
      if (mode === 'create') {
        const parsedSeats = Number(seatsAvailable);
        if (!Number.isInteger(parsedSeats) || parsedSeats < 0) {
          setError('Initial seats must be a non-negative whole number.');
          setSubmitting(false);
          return;
        }

        const { event: created } = await eventsApi.create({
          eventCode: eventCode.trim(),
          name: name.trim(),
          venue: venue.trim(),
          category: category.trim(),
          dateTime: isoDateTime,
          ticketPrice: parsedPrice,
          discountPercentage: parsedDiscount,
          seatsAvailable: parsedSeats,
        });
        toast.success(`Created event "${created.name}"`);
        onSaved(created, 'create');
        onOpenChange(false);
      } else if (event) {
        const { event: updated } = await eventsApi.update(event.id, {
          eventCode: eventCode.trim(),
          name: name.trim(),
          venue: venue.trim(),
          category: category.trim(),
          dateTime: isoDateTime,
          ticketPrice: parsedPrice,
          discountPercentage: parsedDiscount,
        });
        toast.success(`Updated event "${updated.name}"`);
        onSaved(updated, 'edit');
        onOpenChange(false);
      }
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : 'Could not save event. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {mode === 'create' ? 'Add new event' : 'Edit event details'}
          </DialogTitle>
          <DialogDescription>
            {mode === 'create'
              ? 'Create a new event with a unique code and initial seat allocation.'
              : 'Update event details. Seat capacity is managed via the Add Seats action.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-lg border border-[#F5C2CE] bg-[#FFF1F4] px-3.5 py-2.5 text-sm text-[#9F1239]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor={`${mode}-ev-code`}>Event code</Label>
              <Input
                id={`${mode}-ev-code`}
                placeholder="CONC-2027-01"
                value={eventCode}
                onChange={(e) => setEventCode(e.target.value)}
                className="font-mono"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor={`${mode}-ev-category`}>Category</Label>
              <Input
                id={`${mode}-ev-category`}
                list={`${mode}-category-presets`}
                placeholder="concert"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              />
              <datalist id={`${mode}-category-presets`}>
                {CATEGORY_PRESETS.map((cat) => (
                  <option key={cat} value={cat} />
                ))}
              </datalist>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor={`${mode}-ev-name`}>Event name</Label>
            <Input
              id={`${mode}-ev-name`}
              placeholder="Midnight Echoes Live Concert"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor={`${mode}-ev-venue`}>Venue</Label>
            <Input
              id={`${mode}-ev-venue`}
              placeholder="Grand Arena Auditorium"
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor={`${mode}-ev-datetime`}>Date & time</Label>
              <Input
                id={`${mode}-ev-datetime`}
                type="datetime-local"
                value={dateTime}
                onChange={(e) => setDateTime(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor={`${mode}-ev-price`}>Ticket price ($)</Label>
              <Input
                id={`${mode}-ev-price`}
                type="number"
                min="0"
                step="0.01"
                value={ticketPrice}
                onChange={(e) => setTicketPrice(e.target.value)}
                className="font-mono tabular-nums"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor={`${mode}-ev-discount`}>Discount (%)</Label>
              <Input
                id={`${mode}-ev-discount`}
                type="number"
                min="0"
                max="100"
                step="0.01"
                placeholder="0"
                value={discountPercentage}
                onChange={(e) => setDiscountPercentage(e.target.value)}
                className="font-mono tabular-nums"
              />
            </div>

            {mode === 'create' ? (
              <div className="space-y-1.5">
                <Label htmlFor={`${mode}-ev-seats`}>
                  Initial seats available
                </Label>
                <Input
                  id={`${mode}-ev-seats`}
                  type="number"
                  min="0"
                  step="1"
                  value={seatsAvailable}
                  onChange={(e) => setSeatsAvailable(e.target.value)}
                  className="font-mono tabular-nums"
                  required
                />
              </div>
            ) : (
              <div className="flex items-end">
                {Number(discountPercentage) > 0 &&
                  Number(discountPercentage) <= 100 &&
                  Number.isFinite(Number(ticketPrice)) && (
                    <p className="w-full rounded-md border border-[#E4E4E7] bg-white px-3 py-2 font-mono text-xs text-[#52525B] tabular-nums">
                      Final price:{' '}
                      <strong className="text-[#111111]">
                        {formatCurrency(
                          Math.round(
                            Number(ticketPrice) *
                              (100 - Number(discountPercentage))
                          ) / 100
                        )}
                      </strong>
                    </p>
                  )}
              </div>
            )}
          </div>

          {mode === 'create' &&
            Number(discountPercentage) > 0 &&
            Number(discountPercentage) <= 100 &&
            Number.isFinite(Number(ticketPrice)) && (
              <p className="rounded-md border border-[#E4E4E7] bg-white px-3.5 py-2 font-mono text-xs text-[#52525B] tabular-nums">
                Effective user price:{' '}
                <strong className="text-[#111111]">
                  {formatCurrency(
                    Math.round(
                      Number(ticketPrice) * (100 - Number(discountPercentage))
                    ) / 100
                  )}
                </strong>{' '}
                ({Number(discountPercentage)}% off)
              </p>
            )}

          {mode === 'edit' && event && (
            <p className="rounded-md border border-[#E4E4E7] bg-white px-3.5 py-2.5 text-xs text-[#52525B] tabular-nums">
              Current seats available:{' '}
              <strong className="text-[#09090B]">
                {event.seatsAvailable}
              </strong>
              . To increase seat capacity, use the <strong>Add Seats</strong>{' '}
              button.
            </p>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={submitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : mode === 'create' ? (
                'Create event'
              ) : (
                'Save changes'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
