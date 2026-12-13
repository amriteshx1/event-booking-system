import { AlertCircle, Loader2 } from 'lucide-react';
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
import { ApiError, type EventItem, eventsApi } from '@/lib/api';

interface AddSeatsDialogProps {
  event: EventItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSeatsAdded: (updated: EventItem) => void;
}

export function AddSeatsDialog({
  event,
  open,
  onOpenChange,
  onSeatsAdded,
}: AddSeatsDialogProps) {
  const [seats, setSeats] = React.useState('50');
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (open) {
      setSeats('50');
      setError(null);
    }
  }, [open, event?.id]);

  if (!event) return null;

  const parsedSeats = Number(seats);
  const previewSeats =
    Number.isInteger(parsedSeats) && parsedSeats > 0
      ? event.seatsAvailable + parsedSeats
      : event.seatsAvailable;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!event) return;
    setError(null);

    if (!Number.isInteger(parsedSeats) || parsedSeats < 1) {
      setError('Seats to add must be a whole number of at least 1.');
      return;
    }

    setSubmitting(true);
    try {
      const { event: updated } = await eventsApi.addSeats(
        event.id,
        parsedSeats
      );
      toast.success(`Added ${parsedSeats} seats to "${updated.name}"`);
      onSeatsAdded(updated);
      onOpenChange(false);
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : 'Failed to add seats. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <div className="mb-1">
            <Badge variant="mono">{event.eventCode}</Badge>
          </div>
          <DialogTitle className="line-clamp-2 break-words">
            Add seats — {event.name}
          </DialogTitle>
          <DialogDescription>
            Increase available seat inventory atomically for this event.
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

          <div className="space-y-1.5">
            <Label htmlFor="add-seats-input">Seats to add</Label>
            <Input
              id="add-seats-input"
              type="number"
              min="1"
              step="1"
              value={seats}
              onChange={(e) => {
                setError(null);
                setSeats(e.target.value);
              }}
              className="font-mono text-base tabular-nums"
              required
            />
          </div>

          <div className="flex items-center justify-between rounded-xl border border-[#E5E2D9] bg-[#FAF9F6] px-4 py-3 text-sm tabular-nums">
            <span className="text-[#575550]">New available capacity</span>
            <span
              key={previewSeats}
              className="animate-number-pop inline-block font-mono font-semibold text-[#111111]"
            >
              {event.seatsAvailable} → {previewSeats}
            </span>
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
            <Button type="submit" disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Updating...
                </>
              ) : (
                'Add seats'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
