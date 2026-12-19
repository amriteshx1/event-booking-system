import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { AuthProvider } from '@/context/AuthContext';
import { AUTH_TOKEN_KEY, type BookingWithEvent } from '@/lib/api';
import { MyBookingsPage } from '@/pages/MyBookingsPage';

const futureIso = new Date(Date.now() + 72 * 3600 * 1000).toISOString();
const pastIso = new Date(Date.now() - 2 * 3600 * 1000).toISOString();

const fixtureBookings: BookingWithEvent[] = [
  {
    id: 'bk-upcoming',
    userId: 'u-1',
    eventId: 'ev-1',
    tickets: 2,
    unitPrice: 50,
    discountPercentage: 10,
    discountedUnitPrice: 45,
    totalPrice: 90,
    status: 'confirmed',
    bookedAt: new Date().toISOString(),
    cancelledAt: null,
    event: {
      id: 'ev-1',
      eventCode: 'UP-01',
      name: 'Upcoming Symphony',
      venue: 'Main Hall',
      category: 'concert',
      dateTime: futureIso,
      ticketPrice: 50,
    },
  },
  {
    id: 'bk-cancelled',
    userId: 'u-1',
    eventId: 'ev-2',
    tickets: 1,
    unitPrice: 30,
    discountPercentage: 0,
    discountedUnitPrice: 30,
    totalPrice: 30,
    status: 'cancelled',
    bookedAt: new Date().toISOString(),
    cancelledAt: new Date().toISOString(),
    event: {
      id: 'ev-2',
      eventCode: 'CN-02',
      name: 'Cancelled Talk',
      venue: 'Room B',
      category: 'conference',
      dateTime: futureIso,
      ticketPrice: 30,
    },
  },
  {
    id: 'bk-past',
    userId: 'u-1',
    eventId: 'ev-3',
    tickets: 3,
    unitPrice: 20,
    discountPercentage: 0,
    discountedUnitPrice: 20,
    totalPrice: 60,
    status: 'confirmed',
    bookedAt: pastIso,
    cancelledAt: null,
    event: {
      id: 'ev-3',
      eventCode: 'PAST-03',
      name: 'Started Match',
      venue: 'Old Arena',
      category: 'sports',
      dateTime: pastIso,
      ticketPrice: 20,
    },
  },
];

describe('MyBookingsPage', () => {
  it('shows Cancel button only for confirmed upcoming bookings and cancels upon confirmation', async () => {
    window.localStorage.setItem(AUTH_TOKEN_KEY, 'valid-jwt');
    const fetchMock = vi.fn((url: string, opts?: RequestInit) => {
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
      if (url === '/api/bookings/me') {
        return Promise.resolve(
          new Response(JSON.stringify({ bookings: fixtureBookings }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          })
        );
      }
      if (url === '/api/bookings/bk-upcoming/cancel' && opts?.method === 'POST') {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              booking: {
                ...fixtureBookings[0],
                status: 'cancelled',
                cancelledAt: new Date().toISOString(),
              },
              event: { id: 'ev-1', seatsAvailable: 12 },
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
          <MyBookingsPage />
        </AuthProvider>
      </MemoryRouter>
    );

    expect(await screen.findByText('Upcoming Symphony')).toBeInTheDocument();
    expect(screen.getByText('10% off')).toBeInTheDocument();
    expect(screen.getByText('$90.00')).toBeInTheDocument();
    expect(screen.getByText('Cancelled Talk')).toBeInTheDocument();
    expect(screen.getByText('Started Match')).toBeInTheDocument();

    // Only the single confirmed upcoming booking should display a Cancel button
    const cancelButtons = screen.getAllByRole('button', { name: /^cancel$/i });
    expect(cancelButtons).toHaveLength(1);

    await user.click(cancelButtons[0]!);
    await user.click(
      screen.getByRole('button', { name: /confirm cancellation/i })
    );

    await waitFor(() => {
      expect(screen.queryByRole('button', { name: /^cancel$/i })).toBeNull();
    });
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/bookings/bk-upcoming/cancel',
      expect.objectContaining({ method: 'POST' })
    );
    vi.unstubAllGlobals();
  });
});
