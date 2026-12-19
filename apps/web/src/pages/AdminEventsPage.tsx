import {
  AlertCircle,
  Loader2,
  Pencil,
  Plus,
  PlusCircle,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import * as React from 'react';
import { toast } from 'sonner';
import { AddSeatsDialog } from '@/components/AddSeatsDialog';
import { EventFormDialog } from '@/components/EventFormDialog';
import { Layout } from '@/components/Layout';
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
import { ApiError, type EventItem, eventsApi } from '@/lib/api';
import { formatCurrency, formatEventDate, isEventStarted } from '@/lib/utils';

export function AdminEventsPage() {
  const [events, setEvents] = React.useState<EventItem[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const [createOpen, setCreateOpen] = React.useState(false);
  const [editingEvent, setEditingEvent] = React.useState<EventItem | null>(null);
  const [seatsEvent, setSeatsEvent] = React.useState<EventItem | null>(null);
  const [deletingEvent, setDeletingEvent] = React.useState<EventItem | null>(
    null
  );
  const [deleting, setDeleting] = React.useState(false);
  const [deleteError, setDeleteError] = React.useState<string | null>(null);

  const loadAllEvents = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { events: rows } = await eventsApi.list(true);
      setEvents(rows);
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : 'Failed to load events.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    void loadAllEvents();
  }, [loadAllEvents]);

  function handleSaved(saved: EventItem, mode: 'create' | 'edit') {
    setEvents((prev) => {
      const next =
        mode === 'create'
          ? [...prev, saved]
          : prev.map((ev) => (ev.id === saved.id ? saved : ev));
      return next.sort(
        (a, b) =>
          new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime()
      );
    });
  }

  function handleSeatsAdded(updated: EventItem) {
    setEvents((prev) =>
      prev.map((ev) => (ev.id === updated.id ? updated : ev))
    );
  }

  async function handleConfirmDelete() {
    if (!deletingEvent) return;
    setDeleting(true);
    setDeleteError(null);
    try {
      await eventsApi.remove(deletingEvent.id);
      setEvents((prev) => prev.filter((ev) => ev.id !== deletingEvent.id));
      toast.success(`Deleted event "${deletingEvent.name}"`);
      setDeletingEvent(null);
    } catch (err) {
      setDeleteError(
        err instanceof ApiError ? err.message : 'Unable to delete event.'
      );
    } finally {
      setDeleting(false);
    }
  }

  const upcomingCount = events.filter((e) => !isEventStarted(e.dateTime)).length;
  const soldOutCount = events.filter((e) => e.seatsAvailable === 0).length;
  const totalOpenSeats = events.reduce((acc, e) => acc + e.seatsAvailable, 0);

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-editorial text-5xl font-semibold leading-none tracking-[-0.045em] text-[#111111] sm:text-7xl">
              Event&nbsp;inventory
            </h1>
            {!loading && !error && events.length > 0 && (
              <p className="mt-1.5 font-mono text-xs text-[#575550] tabular-nums">
                {events.length} total · {upcomingCount} upcoming ·{' '}
                {soldOutCount} sold out · {totalOpenSeats} open seats
              </p>
            )}
          </div>

          <Button onClick={() => setCreateOpen(true)} size="md">
            <Plus className="h-4 w-4" />
            Add Event
          </Button>
        </div>

        {error && (
          <div
            role="alert"
            className="flex flex-col items-start justify-between gap-3 border-l-2 border-[#B91C1C] bg-[#B91C1C]/5 p-5 text-sm text-[#991B1B] sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
            <Button variant="outline" size="sm" onClick={loadAllEvents}>
              <RefreshCw className="h-3.5 w-3.5" />
              Retry
            </Button>
          </div>
        )}

        {loading ? (
          <div aria-label="Loading inventory" className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="skeleton-shimmer h-20 rounded-xl border border-[#E5E2D9]"
              />
            ))}
          </div>
        ) : !error && events.length === 0 ? (
          <div className="border-y border-[#CFCABD] py-16">
            <h2 className="font-editorial text-2xl font-semibold tracking-[-0.025em] text-[#111111]">
              No events yet
            </h2>
            <p className="mt-1 text-sm text-[#575550]">
              Create your first event to start accepting bookings.
            </p>
            <Button className="mt-5" onClick={() => setCreateOpen(true)}>
              <Plus className="h-4 w-4" />
              Add Event
            </Button>
          </div>
        ) : (
          <div className="border-t border-[#111111]">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#CFCABD] font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#6B675D]">
                    <th className="py-3.5 pl-0 pr-3">Event</th>
                    <th className="px-3 py-3.5">Category</th>
                    <th className="px-3 py-3.5">Date & Time</th>
                    <th className="px-3 py-3.5 text-right">Price</th>
                    <th className="px-3 py-3.5 text-right">Seats</th>
                    <th className="py-3.5 pl-3 pr-0 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DDD8CC]">
                  {events.map((event) => {
                    const started = isEventStarted(event.dateTime);
                    const { fullLabel } = formatEventDate(event.dateTime);

                    return (
                      <tr
                        key={event.id}
                        className="transition-colors hover:bg-white/60"
                      >
                        <td className="max-w-[240px] py-4 pl-0 pr-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge variant="mono">{event.eventCode}</Badge>
                            {started && <Badge variant="neutral">Past</Badge>}
                          </div>
                          <p
                            title={event.name}
                            className="mt-1.5 truncate font-semibold text-[#111111]"
                          >
                            {event.name}
                          </p>
                          <p
                            title={event.venue}
                            className="truncate text-xs text-[#575550]"
                          >
                            {event.venue}
                          </p>
                        </td>

                        <td className="px-3 py-4">
                          <Badge variant="neutral" className="capitalize">
                            {event.category}
                          </Badge>
                        </td>

                        <td className="whitespace-nowrap px-3 py-4 font-mono text-xs text-[#52525B] tabular-nums">
                          {fullLabel}
                        </td>

                        <td className="whitespace-nowrap px-3 py-4 text-right font-mono tabular-nums">
                          {event.discountPercentage > 0 ? (
                            <div>
                              <span className="font-semibold text-[#09090B]">
                                {formatCurrency(event.discountedPrice)}
                              </span>
                              <div className="text-[11px] text-[#6B675D]">
                                <span className="line-through">
                                  {formatCurrency(event.ticketPrice)}
                                </span>{' '}
                                <span className="font-semibold text-[#FF4D1C]">
                                  {event.discountPercentage}% off
                                </span>
                              </div>
                            </div>
                          ) : (
                            <span className="font-semibold text-[#09090B]">
                              {formatCurrency(event.ticketPrice)}
                            </span>
                          )}
                        </td>

                        <td className="whitespace-nowrap px-3 py-4 text-right tabular-nums">
                          {event.seatsAvailable === 0 ? (
                            <Badge variant="danger">0 (Sold Out)</Badge>
                          ) : (
                            <span className="font-mono font-semibold text-[#09090B]">
                              {event.seatsAvailable}
                            </span>
                          )}
                        </td>

                        <td className="whitespace-nowrap py-4 pl-3 pr-0 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setSeatsEvent(event)}
                            >
                              <PlusCircle className="h-3.5 w-3.5" />
                              Add Seats
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setEditingEvent(event)}
                              aria-label={`Edit ${event.name}`}
                            >
                              <Pencil className="h-3.5 w-3.5" />
                              Edit
                            </Button>
                            <Button
                              variant="destructiveOutline"
                              size="sm"
                              onClick={() => {
                                setDeleteError(null);
                                setDeletingEvent(event);
                              }}
                              aria-label={`Delete ${event.name}`}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              Delete
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <EventFormDialog
        mode="create"
        open={createOpen}
        onOpenChange={setCreateOpen}
        onSaved={handleSaved}
      />

      <EventFormDialog
        mode="edit"
        event={editingEvent}
        open={Boolean(editingEvent)}
        onOpenChange={(open) => {
          if (!open) setEditingEvent(null);
        }}
        onSaved={handleSaved}
      />

      <AddSeatsDialog
        event={seatsEvent}
        open={Boolean(seatsEvent)}
        onOpenChange={(open) => {
          if (!open) setSeatsEvent(null);
        }}
        onSeatsAdded={handleSeatsAdded}
      />

      <Dialog
        open={Boolean(deletingEvent)}
        onOpenChange={(open) => {
          if (!open && !deleting) {
            setDeletingEvent(null);
            setDeleteError(null);
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete event?</DialogTitle>
            <DialogDescription>
              {deletingEvent && (
                <>
                  Are you sure you want to delete{' '}
                  <strong>{deletingEvent.name}</strong> (
                  <span className="font-mono">{deletingEvent.eventCode}</span>)?
                  Events with existing bookings cannot be deleted.
                </>
              )}
            </DialogDescription>
          </DialogHeader>

          {deleteError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-lg border border-[#F5C2CE] bg-[#FFF1F4] px-3.5 py-2.5 text-sm text-[#9F1239]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{deleteError}</span>
            </div>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeletingEvent(null)}
              disabled={deleting}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleConfirmDelete}
              disabled={deleting}
            >
              {deleting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                'Delete event'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Layout>
  );
}
