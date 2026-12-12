import {
  AlertCircle,
  Clock,
  Loader2,
  MapPin,
  RefreshCw,
  Ticket,
  XCircle,
} from 'lucide-react';
import * as React from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ApiError, bookingsApi, type BookingWithEvent } from '@/lib/api';
import {
  cn,
  formatCurrency,
  formatEventDate,
  isEventStarted,
} from '@/lib/utils';

type StatusFilter = 'all' | 'confirmed' | 'cancelled';

export function MyBookingsPage() {
  const [bookings, setBookings] = React.useState<BookingWithEvent[]>([]);
  const [statusFilter, setStatusFilter] = React.useState<StatusFilter>('all');
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [bookingToCancel, setBookingToCancel] =
    React.useState<BookingWithEvent | null>(null);
  const [cancelling, setCancelling] = React.useState(false);
  const [cancelError, setCancelError] = React.useState<string | null>(null);

  const loadBookings = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { bookings: rows } = await bookingsApi.listMine();
      setBookings(rows);
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : 'Failed to load your bookings.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    void loadBookings();
  }, [loadBookings]);

  async function handleConfirmCancel() {
    if (!bookingToCancel) return;
    setCancelling(true);
    setCancelError(null);
    try {
      const result = await bookingsApi.cancel(bookingToCancel.id);
      setBookings((prev) =>
        prev.map((item) =>
          item.id === bookingToCancel.id
            ? {
                ...item,
                status: result.booking.status,
                cancelledAt: result.booking.cancelledAt,
              }
            : item
        )
      );
      toast.success(
        `Cancelled ${bookingToCancel.tickets} ${bookingToCancel.tickets === 1 ? 'ticket' : 'tickets'} for ${bookingToCancel.event.name}`
      );
      setBookingToCancel(null);
    } catch (err) {
      setCancelError(
        err instanceof ApiError
          ? err.message
          : 'Unable to cancel this booking.'
      );
    } finally {
      setCancelling(false);
    }
  }

  const confirmedCount = bookings.filter((b) => b.status === 'confirmed').length;
  const cancelledCount = bookings.filter((b) => b.status === 'cancelled').length;

  const visibleBookings =
    statusFilter === 'all'
      ? bookings
      : bookings.filter((b) => b.status === statusFilter);

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
              Your Passes
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-[-0.02em] text-[#0C1821]">
              My Bookings
            </h1>
          </div>

          {!loading && bookings.length > 0 && (
            <div
              role="tablist"
              aria-label="Filter bookings by status"
              className="inline-flex rounded-xl border border-[#DCE2E8] bg-white p-1"
            >
              {(
                [
                  { id: 'all', label: `All (${bookings.length})` },
                  { id: 'confirmed', label: `Confirmed (${confirmedCount})` },
                  { id: 'cancelled', label: `Cancelled (${cancelledCount})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={statusFilter === tab.id}
                  onClick={() => setStatusFilter(tab.id)}
                  className={cn(
                    'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors tabular-nums',
                    statusFilter === tab.id
                      ? 'bg-[#0C1821] text-white'
                      : 'text-[#4B5C6B] hover:text-[#0C1821]'
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {error && (
          <div
            role="alert"
            className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#F5C2CE] bg-[#FFF1F4] p-5 text-sm text-[#9F1239] sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
            <Button variant="outline" size="sm" onClick={loadBookings}>
              <RefreshCw className="h-3.5 w-3.5" />
              Retry
            </Button>
          </div>
        )}

        {loading ? (
          <div aria-label="Loading bookings" className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="h-36 animate-pulse rounded-2xl border border-[#DCE2E8] bg-white p-5"
              />
            ))}
          </div>
        ) : !error && bookings.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#CBD5DF] bg-white px-6 py-16 text-center">
            <Ticket className="h-10 w-10 text-[#788999]" />
            <h2 className="mt-4 text-lg font-bold text-[#0C1821]">
              No bookings yet
            </h2>
            <p className="mt-1 max-w-sm text-sm text-[#4B5C6B]">
              Browse upcoming concerts, conferences, sports, and theatre shows
              to reserve your seats.
            </p>
            <Button asChild className="mt-5">
              <Link to="/">Browse upcoming events</Link>
            </Button>
          </div>
        ) : visibleBookings.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#CBD5DF] bg-white px-6 py-12 text-center text-sm text-[#4B5C6B]">
            No {statusFilter} bookings found.
          </div>
        ) : (
          <div className="space-y-4">
            {visibleBookings.map((booking) => {
              const eventDate = formatEventDate(booking.event.dateTime);
              const bookedDate = formatEventDate(booking.bookedAt);
              const eventStarted = isEventStarted(booking.event.dateTime);
              const canCancel = booking.status === 'confirmed' && !eventStarted;
              const isCancelled = booking.status === 'cancelled';

              return (
                <article
                  key={booking.id}
                  className={cn(
                    'relative flex flex-col overflow-hidden rounded-2xl border border-[#DCE2E8] bg-white transition-all duration-150 sm:flex-row',
                    isCancelled && 'bg-[#FAFBFD] opacity-80'
                  )}
                >
                  {/* Left date stub */}
                  <div
                    className={cn(
                      'flex items-center justify-between gap-4 border-b border-dashed border-[#D3DCE4] px-5 py-3.5 sm:w-28 sm:shrink-0 sm:flex-col sm:justify-center sm:gap-1 sm:border-b-0 sm:border-r sm:px-4 sm:py-5',
                      isCancelled ? 'bg-[#F0F3F6]' : 'bg-[#F8FAFC]'
                    )}
                  >
                    <div className="flex items-baseline gap-2 sm:flex-col sm:items-center sm:gap-0">
                      <span
                        className={cn(
                          'font-mono text-[11px] font-semibold tracking-[0.16em]',
                          isCancelled ? 'text-[#788999]' : 'text-[#0F766E]'
                        )}
                      >
                        {eventDate.monthShort}
                      </span>
                      <span className="font-[var(--font-display)] text-2xl font-bold leading-none text-[#0C1821] sm:mt-1 sm:text-3xl tabular-nums">
                        {eventDate.dayNum}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-[#788999] tabular-nums">
                      {eventDate.yearNum}
                    </span>
                  </div>

                  {/* Pass body */}
                  <div className="min-w-0 flex-1 space-y-2 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-xs text-[#64748B]">
                        <span className="font-medium text-[#334155]">
                          {booking.event.eventCode}
                        </span>
                        <span className="mx-1.5 text-[#CBD5DF]">·</span>
                        <span className="capitalize">
                          {booking.event.category}
                        </span>
                      </p>

                      <span
                        className={cn(
                          'inline-flex items-center gap-1.5 text-xs font-semibold capitalize',
                          isCancelled
                            ? 'text-[#64748B]'
                            : eventStarted
                              ? 'text-[#B45309]'
                              : 'text-[#15803D]'
                        )}
                      >
                        <span
                          className={cn(
                            'h-1.5 w-1.5 rounded-full',
                            isCancelled
                              ? 'bg-[#94A3B8]'
                              : eventStarted
                                ? 'bg-[#D97706]'
                                : 'bg-[#16A34A]'
                          )}
                        />
                        {isCancelled
                          ? 'Cancelled'
                          : eventStarted
                            ? 'Confirmed · Started'
                            : 'Confirmed'}
                      </span>
                    </div>

                    <h2 className="text-lg font-bold tracking-[-0.015em] text-[#0C1821]">
                      {booking.event.name}
                    </h2>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-[#4B5C6B]">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#788999]" />
                        {booking.event.venue}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs tabular-nums">
                        <Clock className="h-3.5 w-3.5 text-[#788999]" />
                        {eventDate.timeLabel}
                      </span>
                    </div>

                    <p className="pt-0.5 text-xs text-[#788999] tabular-nums">
                      Booked {bookedDate.fullLabel}
                      {booking.cancelledAt
                        ? ` · Cancelled ${formatEventDate(booking.cancelledAt).fullLabel}`
                        : ''}
                    </p>
                  </div>

                  {/* Right admission & cancel stub with perforated seam */}
                  <div className="relative flex flex-row items-center justify-between gap-4 border-t border-dashed border-[#D3DCE4] px-5 py-4 sm:w-52 sm:shrink-0 sm:flex-col sm:items-end sm:justify-center sm:border-l sm:border-t-0 sm:px-5 sm:py-5">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none hidden sm:block absolute -left-2.5 -top-2.5 h-5 w-5 rounded-full border border-[#DCE2E8] bg-[#F4F6F8]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none hidden sm:block absolute -bottom-2.5 -left-2.5 h-5 w-5 rounded-full border border-[#DCE2E8] bg-[#F4F6F8]"
                    />

                    <div className="sm:text-right">
                      <p className="font-mono text-xs text-[#4B5C6B] tabular-nums">
                        {booking.tickets}{' '}
                        {booking.tickets === 1 ? 'ticket' : 'tickets'} ×{' '}
                        {formatCurrency(booking.unitPrice)}
                      </p>
                      <p className="mt-0.5 font-mono text-xl font-semibold text-[#0C1821] tabular-nums">
                        {formatCurrency(booking.totalPrice)}
                      </p>
                    </div>

                    {canCancel && (
                      <Button
                        variant="destructiveOutline"
                        size="sm"
                        onClick={() => {
                          setCancelError(null);
                          setBookingToCancel(booking);
                        }}
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        Cancel
                      </Button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <Dialog
        open={Boolean(bookingToCancel)}
        onOpenChange={(open) => {
          if (!open && !cancelling) {
            setBookingToCancel(null);
            setCancelError(null);
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cancel this booking?</DialogTitle>
            <DialogDescription>
              {bookingToCancel && (
                <>
                  This will cancel your{' '}
                  <strong>
                    {bookingToCancel.tickets}{' '}
                    {bookingToCancel.tickets === 1 ? 'ticket' : 'tickets'}
                  </strong>{' '}
                  for <strong>{bookingToCancel.event.name}</strong> and return
                  the seats to availability. This action cannot be undone.
                </>
              )}
            </DialogDescription>
          </DialogHeader>

          {cancelError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-lg border border-[#F5C2CE] bg-[#FFF1F4] px-3.5 py-2.5 text-sm text-[#9F1239]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{cancelError}</span>
            </div>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setBookingToCancel(null)}
              disabled={cancelling}
            >
              Keep booking
            </Button>
            <Button
              variant="destructive"
              onClick={handleConfirmCancel}
              disabled={cancelling}
            >
              {cancelling ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Cancelling...
                </>
              ) : (
                'Confirm cancellation'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Layout>
  );
}
