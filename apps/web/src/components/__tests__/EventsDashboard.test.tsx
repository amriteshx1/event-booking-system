import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { BookEventDialog } from '@/components/BookEventDialog';
import { EventCard } from '@/components/EventCard';
import { AuthProvider } from '@/context/AuthContext';
import { AUTH_TOKEN_KEY, type EventItem } from '@/lib/api';
import { EventsPage } from '@/pages/EventsPage';

function makeEvent(overrides: Partial<EventItem> = {}): EventItem {
  return {
    id: 'ev-1',
    eventCode: 'CONC-01',
    name: 'Midnight Jazz',
    venue: 'City Arena',
    category: 'concert',
    dateTime: new Date(Date.now() + 48 * 3600 * 1000).toISOString(),
    ticketPrice: 19.99,
    discountPercentage: 0,
    discountedPrice: 19.99,
    seatsAvailable: 12,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...overrides,
  };
}

describe('Events Dashboard & Booking Components', () => {
  it('disables Book button when an event is sold out or already started', () => {
    const onBook = vi.fn();

    const { rerender } = render(
      <EventCard event={makeEvent({ seatsAvailable: 0 })} onBook={onBook} />
    );
    expect(screen.getByRole('button', { name: /sold out/i })).toBeDisabled();

    rerender(
      <EventCard
        event={makeEvent({
          dateTime: new Date(Date.now() - 3600 * 1000).toISOString(),
          seatsAvailable: 20,
        })}
        onBook={onBook}
      />
    );
    expect(screen.getByRole('button', { name: /event started/i })).toBeDisabled();

    rerender(<EventCard event={makeEvent({ seatsAvailable: 5 })} onBook={onBook} />);
    expect(screen.getByRole('button', { name: /^book$/i })).toBeEnabled();
  });

  it('displays discounted price and calculates discounted total in BookEventDialog', async () => {
    const discountedEvent = makeEvent({
      ticketPrice: 100,
      discountPercentage: 25.5,
      discountedPrice: 74.5,
      seatsAvailable: 10,
    });

    const { rerender } = render(
      <EventCard event={discountedEvent} onBook={vi.fn()} />
    );
    expect(screen.getByText('$74.50')).toBeInTheDocument();
    expect(screen.getByText('$100.00')).toBeInTheDocument();
    expect(screen.getByText('25.5% off')).toBeInTheDocument();

    const user = userEvent.setup();
    rerender(
      <BookEventDialog
        event={discountedEvent}
        open
        onOpenChange={vi.fn()}
        onBooked={vi.fn()}
      />
    );

    await user.click(screen.getByRole('button', { name: /increase tickets/i }));
    expect(screen.getByTestId('booking-total-price')).toHaveTextContent('$149.00');
  });

  it('calculates exact total price in BookEventDialog and submits booking', async () => {
    const fetchMock = vi.fn().mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          booking: { id: 'b-1', tickets: 3, totalPrice: 59.97, status: 'confirmed' },
          event: { id: 'ev-1', seatsAvailable: 9 },
        }),
        { status: 201, headers: { 'Content-Type': 'application/json' } }
      )
    );
    vi.stubGlobal('fetch', fetchMock);

    const onBooked = vi.fn();
    const onOpenChange = vi.fn();
    const user = userEvent.setup();

    render(
      <BookEventDialog
        event={makeEvent({ ticketPrice: 19.99, seatsAvailable: 12 })}
        open
        onOpenChange={onOpenChange}
        onBooked={onBooked}
      />
    );

    await user.click(screen.getByRole('button', { name: /increase tickets/i }));
    await user.click(screen.getByRole('button', { name: /increase tickets/i }));

    expect(screen.getByTestId('booking-total-price')).toHaveTextContent('$59.97');

    await user.click(screen.getByRole('button', { name: /confirm booking/i }));

    await waitFor(() => {
      expect(onBooked).toHaveBeenCalledWith('ev-1', 9);
    });
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/events/ev-1/book',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ tickets: 3 }),
      })
    );
    vi.unstubAllGlobals();
  });

  it('loads upcoming events and executes search endpoint when filtering', async () => {
    window.localStorage.setItem(AUTH_TOKEN_KEY, 'valid-jwt');
    const fetchMock = vi.fn((url: string) => {
      if (url === '/api/auth/me') {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              user: { id: 'u-1', name: 'Sam', email: 'sam@example.com', role: 'USER' },
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } }
          )
        );
      }
      if (url === '/api/events') {
        return Promise.resolve(
          new Response(
            JSON.stringify({ events: [makeEvent({ name: 'Midnight Jazz' })] }),
            { status: 200, headers: { 'Content-Type': 'application/json' } }
          )
        );
      }
      if (url.startsWith('/api/events/search')) {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              events: [makeEvent({ id: 'ev-2', name: 'Rock Fest', eventCode: 'ROCK-1' })],
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } }
          )
        );
      }
      return Promise.reject(new Error(`Unexpected fetch: ${url}`));
    });
    vi.stubGlobal('fetch', fetchMock);

    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <AuthProvider>
          <EventsPage />
        </AuthProvider>
      </MemoryRouter>
    );

    expect(await screen.findByText('Midnight Jazz')).toBeInTheDocument();

    await user.type(screen.getByLabelText(/event name/i), 'Rock');
    await user.click(screen.getByRole('button', { name: /^search$/i }));

    expect(await screen.findByText('Rock Fest')).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/events/search?name=Rock',
      expect.objectContaining({ method: 'GET' })
    );
    vi.unstubAllGlobals();
  });
});
