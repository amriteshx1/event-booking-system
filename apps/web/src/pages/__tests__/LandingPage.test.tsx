import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { LandingPage } from '@/pages/LandingPage';

describe('LandingPage', () => {
  it('renders the landing sections with live interactive controls and zero unauthenticated API calls', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <LandingPage />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: /live nights/i })
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole('link', { name: /sign in/i }).length
    ).toBeGreaterThan(0);
    expect(
      screen.getByRole('link', { name: /create free account/i })
    ).toHaveAttribute('href', '/register');

    // 1. Hero scene switcher
    const heroDock = screen.getByRole('group', {
      name: /preview venue atmosphere/i,
    });
    const theatreBtn = within(heroDock).getByRole('button', {
      name: /theatre/i,
    });
    await user.click(theatreBtn);
    expect(theatreBtn).toHaveAttribute('aria-pressed', 'true');
    expect(
      screen.getByText(/royal civic theatre · opening-night premieres/i)
    ).toBeInTheDocument();

    // 2. Programme filter
    const programmeFilters = screen.getByRole('group', {
      name: /filter season programme/i,
    });
    await user.click(
      within(programmeFilters).getByRole('button', { name: /sports/i })
    );
    expect(screen.getByTestId('programme-list')).toHaveTextContent(
      'City Championship Finals'
    );
    expect(screen.getByTestId('programme-list')).not.toHaveTextContent(
      'The Glass Horizon'
    );

    // 3. Live receipt: locked total, then cancellation returns the seats
    expect(screen.getByTestId('preview-total')).toHaveTextContent('$159.00');
    expect(screen.getByTestId('cancel-demo-seats')).toHaveTextContent(
      '118 seats open'
    );

    await user.click(screen.getByRole('tab', { name: /conference/i }));
    expect(screen.getByTestId('preview-total')).toHaveTextContent('$398.00');

    await user.click(
      screen.getByRole('button', { name: /increase preview tickets/i })
    );
    expect(screen.getByTestId('preview-qty')).toHaveTextContent('3 tickets');
    expect(screen.getByTestId('preview-total')).toHaveTextContent('$597.00');
    expect(screen.getByTestId('cancel-demo-seats')).toHaveTextContent(
      '247 seats open'
    );

    await user.click(screen.getByRole('button', { name: /cancel booking/i }));
    expect(screen.getByTestId('cancel-demo-status')).toHaveTextContent(
      'Cancelled'
    );
    expect(screen.getByTestId('cancel-demo-seats')).toHaveTextContent(
      '250 seats open'
    );

    // 4. Venue stage selection
    const roomButton = screen.getByRole('button', {
      name: /metro convention center/i,
    });
    await user.click(roomButton);
    expect(roomButton).toHaveAttribute('aria-pressed', 'true');

    // 5. Organizer ledger: +50 seats and 409 delete guard
    expect(screen.getByTestId('admin-total-open')).toHaveTextContent('643');
    await user.click(screen.getByRole('button', { name: /\+50 seats/i }));
    expect(screen.getByTestId('admin-demo-seats')).toHaveTextContent(
      '170 seats'
    );
    expect(screen.getByTestId('admin-total-open')).toHaveTextContent('693');

    await user.click(
      screen.getByRole('button', { name: /test delete guard/i })
    );
    expect(screen.getByTestId('admin-delete-guard-alert')).toHaveTextContent(
      /409 conflict/i
    );

    // 6. FAQ accordion
    const faqButton = screen.getByRole('button', {
      name: /does my booking price change/i,
    });
    expect(faqButton).toHaveAttribute('aria-expanded', 'false');
    await user.click(faqButton);
    expect(faqButton).toHaveAttribute('aria-expanded', 'true');

    expect(fetchMock).not.toHaveBeenCalled();
    vi.unstubAllGlobals();
  });
});
