import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { LandingPage } from '@/pages/LandingPage';

describe('LandingPage', () => {
  it('renders interactive cinema hero, ticket pass preview, and zero unauthenticated API calls', async () => {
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
        name: /every room worth being in/i,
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

    // Interactive ticket stub defaults to Concert ($79.50 x 2 = $159.00)
    expect(screen.getByTestId('preview-total')).toHaveTextContent('$159.00');

    // Switch pass preview category to Conference ($199.00) and increment to 3 tickets
    await user.click(screen.getByRole('tab', { name: /conference/i }));
    expect(screen.getByTestId('preview-total')).toHaveTextContent('$398.00');

    await user.click(
      screen.getByRole('button', { name: /increase preview tickets/i })
    );
    expect(screen.getByTestId('preview-qty')).toHaveTextContent('3 tickets');
    expect(screen.getByTestId('preview-total')).toHaveTextContent('$597.00');

    expect(fetchMock).not.toHaveBeenCalled();
    vi.unstubAllGlobals();
  });
});
