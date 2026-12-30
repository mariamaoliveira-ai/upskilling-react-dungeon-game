import { describe, it, expect, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import EndGameModal from './EndGameModal';

describe('EndGameModal', () => {
  it('renders the push result, scores, balance, and round actions in a dialog', () => {
    render(<EndGameModal 
      isOpen={true}
      onClose={() => {}}
      title="Push."
      chips={0}
      playerScore={18}
      dealerScore={18}
      balance={500}
    />);

    const dialog = within(screen.getByRole('dialog'));

    expect(dialog.getByRole('heading', { name: 'Push.' })).toBeVisible();
    expect(dialog.getByText('0 chips')).toBeVisible();
    expect(dialog.getByText('You / Dealer')).toBeVisible();
    expect(dialog.getByText('18 / 18')).toBeVisible();
    expect(dialog.getByText('Balance')).toBeVisible();
    expect(dialog.getByText('500')).toBeVisible();
    expect(dialog.getByRole('button', { name: 'New Round' })).toBeVisible();
    expect(dialog.getByRole('button', { name: 'Close' })).toBeVisible();
  });

  it('stays open when the player interacts with dialog content', async () => {
    const onClose = vi.fn();

    render(
      <EndGameModal
        isOpen={true}
        onClose={onClose}
        title="Push."
        chips={0}
        playerScore={18}
        dealerScore={18}
        balance={500}
      />,
    );

    await userEvent.click(screen.getByRole('heading', { name: 'Push.' }));

    expect(onClose).not.toHaveBeenCalled();
  });

});