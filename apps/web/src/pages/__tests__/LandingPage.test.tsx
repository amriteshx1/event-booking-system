import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { LandingPage } from '@/pages/LandingPage';

describe('LandingPage', () => {
  it('renders hero, auth links, and interactive ticket preview without unauthenticated API calls', async () => {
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
        name: /every live room/i,
      })
    ).toBeInTheDocument();

    expect(screen.getAllByRole('link', { name: /sign in/i }).length).toBeGreaterThan(0);
    expect(
      screen.getByRole('link', { name: /create free account/i })
    ).toHaveAttribute('href', '/register');

    // Interactive preview defaults to Concert ($79.50 x 2 = $159.00)
    expect(screen.getByTestId('preview-total')).toHaveTextContent('$159.00');

    // Switch preview category to Conference ($199.00) and increment to 3 tickets
    await user.click(screen.getByRole('tab', { name: /conference/i }));
    expect(screen.getByTestId('preview-total')).toHaveTextContent('$398.00');

    await user.click(
      screen.getByRole('button', { name: /increase preview tickets/i })
    );
    expect(screen.getByTestId('preview-qty')).toHaveTextContent('3 tickets');
    expect(screen.getByTestId('preview-total')).toHaveTextContent('$597.00');

    // Verify FAQ accordion interaction
    const cancelFaq = screen.getByRole('button', {
      name: /can i cancel a booking after purchasing tickets/i,
    });
    expect(cancelFaq).toHaveAttribute('aria-expanded', 'false');
    await user.click(cancelFaq);
    expect(cancelFaq).toHaveAttribute('aria-expanded', 'true');

    expect(fetchMock).not.toHaveBeenCalled();
    vi.unstubAllGlobals();
  });
});
