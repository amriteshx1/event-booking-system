import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { AuthProvider } from '@/context/AuthContext';
import { AUTH_TOKEN_KEY, type EventItem } from '@/lib/api';
import { AdminEventsPage } from '@/pages/AdminEventsPage';

const sampleEvent: EventItem = {
  id: 'ev-admin-1',
  eventCode: 'ADM-01',
  name: 'Tech Summit',
  venue: 'Convention Center',
  category: 'conference',
  dateTime: new Date(Date.now() + 72 * 3600 * 1000).toISOString(),
  ticketPrice: 120,
  discountPercentage: 0,
  discountedPrice: 120,
  seatsAvailable: 40,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

describe('AdminEventsPage', () => {
  it('edits event without sending seatsAvailable, adds seats, and surfaces 409 delete conflict', async () => {
    window.localStorage.setItem(AUTH_TOKEN_KEY, 'admin-jwt');

    const fetchMock = vi.fn((url: string, opts?: RequestInit) => {
      if (url === '/api/auth/me') {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              user: {
                id: 'admin-1',
                name: 'System Admin',
                email: 'admin@example.com',
                role: 'ADMIN',
              },
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } }
          )
        );
      }
      if (url === '/api/events?includePast=true') {
        return Promise.resolve(
          new Response(JSON.stringify({ events: [sampleEvent] }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          })
        );
      }
      if (url === '/api/events/ev-admin-1' && opts?.method === 'PUT') {
        const body = JSON.parse(String(opts.body));
        expect(body.seatsAvailable).toBeUndefined();
        return Promise.resolve(
          new Response(
            JSON.stringify({
              event: { ...sampleEvent, name: body.name },
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } }
          )
        );
      }
      if (url === '/api/events/ev-admin-1/add-seats' && opts?.method === 'POST') {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              event: {
                ...sampleEvent,
                name: 'Updated Tech Summit',
                seatsAvailable: 90,
              },
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } }
          )
        );
      }
      if (url === '/api/events/ev-admin-1' && opts?.method === 'DELETE') {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              error: {
                code: 'EVENT_HAS_BOOKINGS',
                message: 'Cannot delete an event that has existing bookings.',
              },
            }),
            { status: 409, headers: { 'Content-Type': 'application/json' } }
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
          <AdminEventsPage />
        </AuthProvider>
      </MemoryRouter>
    );

    expect(await screen.findByText('Tech Summit')).toBeInTheDocument();

    // 1. Edit event (confirming seatsAvailable is omitted)
    await user.click(screen.getByRole('button', { name: /edit tech summit/i }));
    const nameInput = screen.getByLabelText(/event name/i);
    await user.clear(nameInput);
    await user.type(nameInput, 'Updated Tech Summit');
    await user.click(screen.getByRole('button', { name: /save changes/i }));

    expect(await screen.findByText('Updated Tech Summit')).toBeInTheDocument();

    // 2. Add seats
    await user.click(screen.getByRole('button', { name: /add seats/i }));
    await user.click(screen.getByRole('button', { name: /^add seats$/i }));

    await waitFor(() => {
      expect(screen.getByText('90')).toBeInTheDocument();
    });

    // 3. Delete event with existing bookings -> 409 conflict surfaced clearly
    await user.click(
      screen.getByRole('button', { name: /delete updated tech summit/i })
    );
    await user.click(screen.getByRole('button', { name: /^delete event$/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Cannot delete an event that has existing bookings.'
    );
    vi.unstubAllGlobals();
  });
});
