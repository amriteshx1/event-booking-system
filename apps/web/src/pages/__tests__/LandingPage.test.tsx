import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { LandingPage } from '@/pages/LandingPage';

describe('LandingPage', () => {
  it('renders full 7-section landing experience with interactive controls and zero unauthenticated API calls', async () => {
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

    // 1. Hero venue scene switcher
    const heroDock = screen.getByRole('group', {
      name: /preview venue atmosphere/i,
    });
    const theatreSceneBtn = within(heroDock).getByRole('button', {
      name: /theatre/i,
    });
    await user.click(theatreSceneBtn);
    expect(theatreSceneBtn).toHaveAttribute('aria-pressed', 'true');
    expect(
      screen.getByText(/royal civic theatre · opening-night premieres/i)
    ).toBeInTheDocument();

    // 2. Season programme schedule filter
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

    // 3. Bento Tile 1: Checkout pass preview
    expect(screen.getByTestId('preview-total')).toHaveTextContent('$159.00');
    await user.click(screen.getByRole('tab', { name: /conference/i }));
    expect(screen.getByTestId('preview-total')).toHaveTextContent('$398.00');
    await user.click(
      screen.getByRole('button', { name: /increase preview tickets/i })
    );
    expect(screen.getByTestId('preview-qty')).toHaveTextContent('3 tickets');
    expect(screen.getByTestId('preview-total')).toHaveTextContent('$597.00');

    // 4. Bento Tile 2: Pre-show cancellation demo
    await user.click(screen.getByRole('button', { name: /cancel pass/i }));
    expect(screen.getByTestId('cancel-demo-status')).toHaveTextContent(
      'Cancelled'
    );
    expect(screen.getByTestId('cancel-demo-seats')).toHaveTextContent(
      '80 seats'
    );

    // 5. Bento Tile 3: Capacity lock demo
    await user.click(screen.getByRole('button', { name: /hold last 2 seats/i }));
    expect(screen.getByTestId('capacity-demo-badge')).toHaveTextContent(
      'Sold Out'
    );
    expect(screen.getByTestId('capacity-demo-count')).toHaveTextContent(
      '50/50 booked'
    );

    // 6. Organizer Admin Studio preview: +50 seats & 409 delete guard
    expect(screen.getByTestId('admin-demo-seats')).toHaveTextContent(
      '120 seats'
    );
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

    // 7. Interactive FAQ accordion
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
