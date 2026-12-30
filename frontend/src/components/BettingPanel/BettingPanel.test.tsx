import { render, screen } from '@testing-library/react';
import { GameState } from '../../game/types';
import '@testing-library/jest-dom';
import userEvent from '@testing-library/user-event';
import BettingPanel from './BettingPanel';
import { describe, it, expect, vi } from 'vitest';

describe('BettingPanel', () => {
  it('shows the balance, 500 chips, a bet form, and a Deal cards button', async () => {
    const user = userEvent.setup();
    render(<BettingPanel gameState={GameState.Initial} balance={500} onPlaceBet={vi.fn()} onViewResult={vi.fn()} />);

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
    render(<BettingPanel gameState={GameState.Initial} balance={500} onPlaceBet={vi.fn()} onViewResult={vi.fn()} />);

    const betInput = screen.getByRole('spinbutton', { name: /bet/i });
    await user.clear(betInput);
    await user.type(betInput, '5');

    expect(screen.getByText('Bet must be at least 10 chips.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /deal cards/i })).toBeDisabled();
  });

  it('shows an error when the bet is bigger than the balance and disables the Deal cards button', async () => {
    const user = userEvent.setup();
    render(<BettingPanel gameState={GameState.Initial} balance={100} onPlaceBet={vi.fn()} onViewResult={vi.fn()} />);

    const betInput = screen.getByRole('spinbutton', { name: /bet/i });
    await user.clear(betInput);
    await user.type(betInput, '150');

    expect(screen.getByText('Bet exceeds available balance.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /deal cards/i })).toBeDisabled();
  });

  it('shows no error when the bet is valid and enables the Deal cards button', async () => {
    const user = userEvent.setup();
    render(<BettingPanel gameState={GameState.Initial} balance={100} onPlaceBet={vi.fn()} onViewResult={vi.fn()} />);

    const betInput = screen.getByRole('spinbutton', { name: /bet/i });
    await user.clear(betInput);
    await user.type(betInput, '50');

    expect(screen.queryByText('Bet must be at least 10 chips.')).not.toBeInTheDocument();
    expect(screen.queryByText('Bet exceeds available balance.')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /deal cards/i })).toBeEnabled();
  });

  it('calls onPlaceBet with the entered bet when Deal cards is clicked', async () => {
    const user = userEvent.setup();
    const onPlaceBet = vi.fn();
    render(<BettingPanel gameState={GameState.Initial} balance={500} onPlaceBet={onPlaceBet} onViewResult={vi.fn()} />);

    const betInput = screen.getByRole('spinbutton', { name: /bet/i });
    await user.clear(betInput);
    await user.type(betInput, '50');
    await user.click(screen.getByRole('button', { name: /deal cards/i }));

    expect(onPlaceBet).toHaveBeenCalledOnce();
    expect(onPlaceBet).toHaveBeenCalledWith(50);
  });

  it('removes the bet form and shows the placed bet once the game moves to the player turn', async () => {
    const user = userEvent.setup();
    const props = { balance: 500, onPlaceBet: vi.fn(), onViewResult: vi.fn() };
    const { rerender } = render(<BettingPanel gameState={GameState.Initial} {...props} />);

    const betInput = screen.getByRole('spinbutton', { name: /bet/i });
    await user.clear(betInput);
    await user.type(betInput, '50');
    await user.click(screen.getByRole('button', { name: /deal cards/i }));

    // The parent changes gameState after the bet is placed
    rerender(<BettingPanel gameState={GameState.PlayerTurn} {...props} />);

    expect(screen.queryByRole('spinbutton', { name: /bet/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /deal cards/i })).not.toBeInTheDocument();
    expect(screen.getByText('50')).toBeVisible();
  });


  it('shows the button to show results when it dealers turn', async () => {
    const user = userEvent.setup();
    const onViewResult = vi.fn();
    render(<BettingPanel gameState={GameState.DealerTurn} balance={500} onPlaceBet={vi.fn()} onViewResult={onViewResult} />);

    expect(screen.getByRole('button', { name: /view result/i })).toBeVisible();
    await user.click(screen.getByRole('button', { name: /view result/i }));
    expect(onViewResult).toHaveBeenCalledOnce();
  });

});
