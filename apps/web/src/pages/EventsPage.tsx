import { AlertCircle, RefreshCw } from 'lucide-react';
import * as React from 'react';
import { BookEventDialog } from '@/components/BookEventDialog';
import { EventCard } from '@/components/EventCard';
import {
  EMPTY_FILTERS,
  EventFilters,
  type FilterFormValues,
  hasActiveFilters,
  toApiSearchFilters,
} from '@/components/EventFilters';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { ApiError, type EventItem, eventsApi } from '@/lib/api';

export function EventsPage() {
  const [events, setEvents] = React.useState<EventItem[]>([]);
  const [filters, setFilters] = React.useState<FilterFormValues>(EMPTY_FILTERS);
  const [isFiltered, setIsFiltered] = React.useState(false);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [selectedEvent, setSelectedEvent] = React.useState<EventItem | null>(
    null
  );

  const fetchUpcoming = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { events: rows } = await eventsApi.list(false);
      setEvents(rows);
      setIsFiltered(false);
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : 'Failed to load upcoming events.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    void fetchUpcoming();
  }, [fetchUpcoming]);

  async function handleSearch(overrideValues?: FilterFormValues) {
    const activeValues = overrideValues ?? filters;
    if (!hasActiveFilters(activeValues)) {
      await fetchUpcoming();
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const { events: rows } = await eventsApi.search(
        toApiSearchFilters(activeValues)
      );
      setEvents(rows);
      setIsFiltered(true);
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : 'Failed to search events.'
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleClearFilters() {
    setFilters(EMPTY_FILTERS);
    await fetchUpcoming();
  }

  function handleBooked(eventId: string, remainingSeats: number) {
    setEvents((prev) =>
      prev.map((ev) =>
        ev.id === eventId ? { ...ev, seatsAvailable: remainingSeats } : ev
      )
    );
  }

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h1 className="font-editorial text-5xl font-semibold leading-none tracking-[-0.045em] text-[#111111] sm:text-7xl">
            {isFiltered ? 'Matching\u00A0events' : 'Upcoming\u00A0events'}
          </h1>
          {!loading && !error && (
            <p className="font-mono text-xs text-[#575550] tabular-nums">
              {events.length} {events.length === 1 ? 'listing' : 'listings'}
            </p>
          )}
        </div>

        <EventFilters
          values={filters}
          onChange={setFilters}
          onSearch={handleSearch}
          onClear={handleClearFilters}
          isSearching={loading}
        />

        {error && (
          <div
            role="alert"
            className="flex flex-col items-start justify-between gap-3 border-l-2 border-[#B91C1C] bg-[#B91C1C]/5 p-5 text-sm text-[#991B1B] sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => (isFiltered ? void handleSearch() : void fetchUpcoming())}
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Retry
            </Button>
          </div>
        )}

        {loading ? (
          <div
            aria-label="Loading events"
            className="border-t border-[#DDD8CC]"
          >
            {Array.from({ length: 5 }).map((_, idx) => (
              <div
                key={idx}
                className="grid grid-cols-[4.25rem_1fr] items-center gap-5 border-b border-[#DDD8CC] py-6 md:grid-cols-[5rem_7.5rem_1fr_9rem_8.5rem] md:gap-7"
              >
                <div className="skeleton-shimmer h-14 w-12 rounded-[3px]" />
                <div className="skeleton-shimmer hidden aspect-[4/3] rounded-[3px] md:block" />
                <div className="space-y-2.5">
                  <div className="skeleton-shimmer h-3 w-1/4 rounded-[2px]" />
                  <div className="skeleton-shimmer h-6 w-3/4 rounded-[2px]" />
                  <div className="skeleton-shimmer h-3.5 w-1/2 rounded-[2px]" />
                </div>
                <div className="skeleton-shimmer hidden h-9 rounded-[2px] md:block" />
                <div className="skeleton-shimmer hidden h-9 rounded-[3px] md:block" />
              </div>
            ))}
          </div>
        ) : !error && events.length === 0 ? (
          <div className="flex flex-col items-center justify-center border-y border-[#CFCABD] px-6 py-20 text-center">
            <h2 className="font-editorial text-2xl font-semibold tracking-[-0.025em] text-[#111111]">
              {isFiltered ? 'No events match your filters' : 'No upcoming events'}
            </h2>
            <p className="mt-1 max-w-sm text-sm text-[#52525B]">
              {isFiltered
                ? 'Try adjusting your search terms, date range, or price limits.'
                : 'Check back soon as new shows and conferences are announced.'}
            </p>
            {isFiltered && (
              <Button
                variant="outline"
                className="mt-5"
                onClick={handleClearFilters}
              >
                Reset filters
              </Button>
            )}
          </div>
        ) : (
          <div className="border-t border-[#111111]">
            {events.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onBook={(ev) => setSelectedEvent(ev)}
              />
            ))}
          </div>
        )}
      </div>

      <BookEventDialog
        event={selectedEvent}
        open={Boolean(selectedEvent)}
        onOpenChange={(open) => {
          if (!open) setSelectedEvent(null);
        }}
        onBooked={handleBooked}
      />
    </Layout>
  );
}
