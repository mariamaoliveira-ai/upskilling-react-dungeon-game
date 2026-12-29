import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import BettingPanel from './BettingPanel';

describe('BettingPanel', () => {
  it('shows the balance, 500 chips, a bet form, and a Deal cards button', async () => {
    const user = userEvent.setup();
    render(<BettingPanel balance={500} />);

    expect(screen.getByRole('heading', { name: /balance/i })).toBeVisible();
    expect(screen.getByText('500')).toBeVisible();

    const betInput = screen.getByRole('spinbutton', { name: /bet/i });
    expect(betInput.closest('form')).toBeInTheDocument();

    await user.clear(betInput);
    await user.type(betInput, '50');
    expect(betInput).toHaveValue(50);

    expect(screen.getByRole('button', { name: /deal cards/i })).toBeVisible();
  });

  it('shows an error when the bet is below 10 and disables the Deal cards button', async () => {
    const user = userEvent.setup();
    render(<BettingPanel balance={500} />);

    const betInput = screen.getByRole('spinbutton', { name: /bet/i });
    await user.clear(betInput);
    await user.type(betInput, '5');

    expect(screen.getByText('Bet must be at least 10 chips.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /deal cards/i })).toBeDisabled();
  });

  it('shows an error when the bet is bigger than the balance and disables the Deal cards button', async () => {
    const user = userEvent.setup();
    render(<BettingPanel balance={100} />);

    const betInput = screen.getByRole('spinbutton', { name: /bet/i });
    await user.clear(betInput);
    await user.type(betInput, '150');

    expect(screen.getByText('Bet exceeds available balance.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /deal cards/i })).toBeDisabled();
  });

  it('shows no error when the bet is valid and enables the Deal cards button', async () => {
    const user = userEvent.setup();
    render(<BettingPanel balance={100} />);

    const betInput = screen.getByRole('spinbutton', { name: /bet/i });
    await user.clear(betInput);
    await user.type(betInput, '50');

    expect(screen.queryByText('Bet must be at least 10 chips.')).not.toBeInTheDocument();
    expect(screen.queryByText('Bet exceeds available balance.')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /deal cards/i })).toBeEnabled();
  });

});
