import { AlertCircle, CalendarX2, RefreshCw } from 'lucide-react';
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
      <div className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
              Box Office
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#0C1821]">
              {isFiltered ? 'Matching Events' : 'Upcoming Events'}
            </h1>
          </div>
          {!loading && !error && (
            <p className="text-sm text-[#4B5C6B] tabular-nums">
              Showing <strong className="text-[#0C1821]">{events.length}</strong>{' '}
              {events.length === 1 ? 'event' : 'events'}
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
            className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#F5C2CE] bg-[#FFF1F4] p-5 text-sm text-[#9F1239] sm:flex-row sm:items-center"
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
            className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-56 animate-pulse rounded-2xl border border-[#DCE2E8] bg-white p-5"
              >
                <div className="flex gap-2">
                  <div className="h-5 w-24 rounded bg-[#E6ECEF]" />
                  <div className="h-5 w-16 rounded bg-[#E6ECEF]" />
                </div>
                <div className="mt-4 h-6 w-3/4 rounded bg-[#E6ECEF]" />
                <div className="mt-3 h-4 w-1/2 rounded bg-[#EBF0F4]" />
                <div className="mt-2 h-4 w-2/3 rounded bg-[#EBF0F4]" />
                <div className="mt-8 flex justify-between border-t border-dashed border-[#E6ECEF] pt-4">
                  <div className="h-7 w-20 rounded bg-[#E6ECEF]" />
                  <div className="h-9 w-24 rounded-lg bg-[#E6ECEF]" />
                </div>
              </div>
            ))}
          </div>
        ) : !error && events.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#CBD5DF] bg-white px-6 py-16 text-center">
            <CalendarX2 className="h-10 w-10 text-[#788999]" />
            <h2 className="mt-4 text-lg font-bold text-[#0C1821]">
              {isFiltered ? 'No events match your filters' : 'No upcoming events'}
            </h2>
            <p className="mt-1 max-w-sm text-sm text-[#4B5C6B]">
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
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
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
