import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { LandingPage } from '@/pages/LandingPage';

describe('LandingPage', () => {
  it('renders interactive cinema hero, Stageshow Bento demos, and zero unauthenticated API calls', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <LandingPage />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', {
        name: /live nights/i,
      })
    ).toBeInTheDocument();

    expect(
      screen.getAllByRole('link', { name: /sign in/i }).length
    ).toBeGreaterThan(0);
    expect(
      screen.getByRole('link', { name: /create free account/i })
    ).toHaveAttribute('href', '/register');

    // Interactive hero venue scene switcher
    const theatreSceneBtn = screen.getByRole('button', { name: /theatre/i });
    await user.click(theatreSceneBtn);
    expect(theatreSceneBtn).toHaveAttribute('aria-pressed', 'true');
    expect(
      screen.getByText(/royal civic theatre · opening-night premieres/i)
    ).toBeInTheDocument();

    // Bento Tile 1: Interactive ticket stub defaults to Concert ($79.50 x 2 = $159.00)
    expect(screen.getByTestId('preview-total')).toHaveTextContent('$159.00');

    // Switch pass preview category to Conference ($199.00) and increment to 3 tickets
    await user.click(screen.getByRole('tab', { name: /conference/i }));
    expect(screen.getByTestId('preview-total')).toHaveTextContent('$398.00');

    await user.click(
      screen.getByRole('button', { name: /increase preview tickets/i })
    );
    expect(screen.getByTestId('preview-qty')).toHaveTextContent('3 tickets');
    expect(screen.getByTestId('preview-total')).toHaveTextContent('$597.00');

    // Bento Tile 2: Pre-show cancellation restores seats
    expect(screen.getByTestId('cancel-demo-status')).toHaveTextContent(
      'Confirmed'
    );
    expect(screen.getByTestId('cancel-demo-seats')).toHaveTextContent(
      '78 seats'
    );
    await user.click(screen.getByRole('button', { name: /cancel pass/i }));
    expect(screen.getByTestId('cancel-demo-status')).toHaveTextContent(
      'Cancelled'
    );
    expect(screen.getByTestId('cancel-demo-seats')).toHaveTextContent(
      '80 seats'
    );

    // Bento Tile 3: Atomic room lock drops remaining seats to Sold Out
    await user.click(screen.getByRole('button', { name: /hold last 2 seats/i }));
    expect(screen.getByTestId('capacity-demo-badge')).toHaveTextContent(
      'Sold Out'
    );
    expect(screen.getByTestId('capacity-demo-count')).toHaveTextContent(
      '50/50 booked'
    );

    // Bento Tile 4: Admin atomic seat block addition
    expect(screen.getByTestId('admin-demo-seats')).toHaveTextContent(
      '120 seats'
    );
    await user.click(screen.getByRole('button', { name: /\+50 seats/i }));
    expect(screen.getByTestId('admin-demo-seats')).toHaveTextContent(
      '170 seats'
    );

    expect(fetchMock).not.toHaveBeenCalled();
    vi.unstubAllGlobals();
  });
});
