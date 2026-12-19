import { AlertCircle, Loader2, RefreshCw } from 'lucide-react';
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
      <div className="space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h1 className="font-editorial text-5xl font-semibold leading-none tracking-[-0.045em] text-[#111111] sm:text-7xl">
            My&nbsp;bookings
          </h1>

          {!loading && bookings.length > 0 && (
            <div
              role="tablist"
              aria-label="Filter bookings by status"
              className="inline-flex items-center gap-6"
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
                    'border-b-2 pb-0.5 text-sm font-medium tabular-nums transition-colors duration-150',
                    statusFilter === tab.id
                      ? 'border-[#111111] text-[#111111]'
                      : 'border-transparent text-[#6B675D] hover:text-[#111111]'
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
            className="flex flex-col items-start justify-between gap-3 border-l-2 border-[#B91C1C] bg-[#B91C1C]/5 p-5 text-sm text-[#991B1B] sm:flex-row sm:items-center"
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
          <div aria-label="Loading bookings" className="border-t border-[#DDD8CC]">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="grid grid-cols-[4.25rem_1fr] items-center gap-5 border-b border-[#DDD8CC] py-6"
              >
                <div className="skeleton-shimmer h-14 w-12 rounded-[3px]" />
                <div className="space-y-2.5">
                  <div className="skeleton-shimmer h-3 w-1/4 rounded-[2px]" />
                  <div className="skeleton-shimmer h-6 w-2/3 rounded-[2px]" />
                  <div className="skeleton-shimmer h-3.5 w-1/2 rounded-[2px]" />
                </div>
              </div>
            ))}
          </div>
        ) : !error && bookings.length === 0 ? (
          <div className="flex flex-col items-start border-y border-[#CFCABD] py-16">
            <h2 className="font-editorial text-2xl font-semibold tracking-[-0.025em] text-[#111111]">
              No bookings yet
            </h2>
            <p className="mt-1.5 max-w-sm text-sm text-[#575550]">
              Browse upcoming concerts, conferences, sports, and theatre shows
              to reserve your seats.
            </p>
            <Button asChild className="mt-5">
              <Link to="/">Browse upcoming events</Link>
            </Button>
          </div>
        ) : visibleBookings.length === 0 ? (
          <p className="border-y border-[#CFCABD] py-12 text-sm text-[#575550]">
            No {statusFilter} bookings found.
          </p>
        ) : (
          <div className="border-t border-[#111111]">
            {visibleBookings.map((booking) => {
              const eventDate = formatEventDate(booking.event.dateTime);
              const bookedDate = formatEventDate(booking.bookedAt);
              const eventStarted = isEventStarted(booking.event.dateTime);
              const canCancel = booking.status === 'confirmed' && !eventStarted;
              const isCancelled = booking.status === 'cancelled';

              const statusLabel = isCancelled
                ? 'Cancelled'
                : eventStarted
                  ? 'Confirmed · Started'
                  : 'Confirmed';

              return (
                <article
                  key={booking.id}
                  className="grid grid-cols-[4.25rem_1fr] items-start gap-x-5 gap-y-4 border-b border-[#DDD8CC] py-6 md:grid-cols-[5rem_1fr_12rem_auto] md:items-center md:gap-x-7"
                >
                  <div className={cn('leading-none', isCancelled && 'opacity-45')}>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6B675D]">
                      {eventDate.monthShort}
                    </p>
                    <p className="mt-1 font-editorial text-[44px] font-semibold tracking-[-0.04em] tabular-nums text-[#111111]">
                      {eventDate.dayNum}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#6B675D] tabular-nums">
                      {eventDate.yearNum}
                    </p>
                  </div>

                  <div className={cn('min-w-0', isCancelled && 'opacity-60')}>
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6B675D]">
                      {booking.event.category} · {booking.event.eventCode}
                    </p>
                    <h2
                      title={booking.event.name}
                      className={cn(
                        'mt-1 line-clamp-2 text-xl font-semibold leading-tight tracking-[-0.025em] text-[#111111] sm:text-2xl',
                        isCancelled && 'line-through decoration-1'
                      )}
                    >
                      {booking.event.name}
                    </h2>
                    <p className="mt-1 truncate text-sm text-[#575550]">
                      {booking.event.venue}
                      <span className="mx-1.5 text-[#B8B3A6]">/</span>
                      <span className="font-mono text-xs tabular-nums">
                        {eventDate.timeLabel}
                      </span>
                    </p>
                    <p className="mt-2 font-mono text-[11px] text-[#6B675D] tabular-nums">
                      <span
                        className={cn(
                          'font-semibold',
                          isCancelled
                            ? 'text-[#6B675D]'
                            : eventStarted
                              ? 'text-[#B45309]'
                              : 'text-[#15803D]'
                        )}
                      >
                        {statusLabel}
                      </span>
                      <span className="mx-1.5 text-[#B8B3A6]">/</span>
                      Booked {bookedDate.fullLabel}
                      {booking.cancelledAt
                        ? ` · Cancelled ${formatEventDate(booking.cancelledAt).fullLabel}`
                        : ''}
                    </p>
                  </div>

                  <div
                    className={cn(
                      'col-start-2 md:col-start-auto md:text-right',
                      isCancelled && 'opacity-60'
                    )}
                  >
                    <p className="font-mono text-xs text-[#575550] tabular-nums">
                      {booking.tickets}{' '}
                      {booking.tickets === 1 ? 'ticket' : 'tickets'} ×{' '}
                      {formatCurrency(
                        booking.discountedUnitPrice ?? booking.unitPrice
                      )}
                    </p>
                    {booking.discountPercentage > 0 && (
                      <p className="mt-0.5 font-mono text-[11px] text-[#6B675D] tabular-nums">
                        <span className="line-through">
                          {formatCurrency(booking.unitPrice)}
                        </span>{' '}
                        <span className="font-semibold text-[#FF4D1C]">
                          {booking.discountPercentage}% off
                        </span>
                      </p>
                    )}
                    <p
                      className={cn(
                        'mt-0.5 font-mono text-xl font-semibold tabular-nums text-[#111111]',
                        isCancelled && 'line-through decoration-1'
                      )}
                    >
                      {formatCurrency(booking.totalPrice)}
                    </p>
                  </div>

                  <div className="col-start-2 min-h-9 md:col-start-auto md:w-24 md:text-right">
                    {canCancel && (
                      <Button
                        variant="destructiveOutline"
                        size="md"
                        onClick={() => {
                          setCancelError(null);
                          setBookingToCancel(booking);
                        }}
                      >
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
              className="flex items-start gap-2.5 border-l-2 border-[#B91C1C] bg-[#B91C1C]/5 px-3.5 py-2.5 text-sm text-[#991B1B]"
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
