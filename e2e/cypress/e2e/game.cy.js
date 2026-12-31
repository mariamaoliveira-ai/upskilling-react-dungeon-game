describe('Dungeon Blackjack', () => {
  const setBet = (value) => {
    cy.get('#bet').then(($input) => {
      const input = $input[0];
      const valueSetter = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        'value',
      ).set;
      valueSetter.call(input, value);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
  };

  beforeEach(() => {
    cy.visit('/');
  });

  it('shows the initial table and validates the bet', () => {
    cy.contains('a', 'Dungeon Blackjack').should('be.visible');
    cy.contains('Place your bet to begin.').should('be.visible');
    cy.contains('500').should('be.visible');

    cy.get('#root > div').should('have.class', 'bg-[#111815]');

    setBet('5');
    cy.contains('Bet must be at least 10 chips.').should('be.visible');
    cy.contains('button', 'Deal cards').should('be.disabled');

    setBet('501');
    cy.contains('Bet exceeds available balance.').should('be.visible');
    cy.contains('button', 'Deal cards').should('be.disabled');

    setBet('10');
    cy.contains('button', 'Deal cards').should('be.enabled');
  });

  it('deals cards, plays a hit and stand, then starts a new round', () => {
    setBet('50');
    cy.contains('button', 'Deal cards').click();

    cy.contains('450').should('be.visible');
    cy.contains('Your turn.').should('be.visible');
    cy.contains('button', 'Hit').should('be.visible');
    cy.contains('button', 'Stand').should('be.visible');
    cy.contains('button', 'Double down').should('be.visible');

    cy.get('[aria-label="Cards"]').eq(0).find('[aria-label="Card slot"]').should('have.length', 2);
    cy.get('[aria-label="Cards"]').eq(0).should('contain.text', '♜');
    cy.get('[aria-label="Cards"]').eq(1).find('[aria-label="Card slot"]').should('have.length', 2);

    cy.contains('button', 'Hit').click();
    cy.get('[aria-label="Cards"]').eq(1).find('[aria-label="Card slot"]').should('have.length', 3);

    cy.contains('button', 'Stand').click();
    cy.contains('Dealer draws to 17.').should('be.visible');
    cy.contains('button', 'Hit').should('not.exist');

    cy.contains('button', 'View result', { timeout: 30000 }).should('be.visible').click();
    cy.get('[role="dialog"]').should('be.visible');
    cy.get('[role="dialog"]').within(() => {
      cy.contains('You / Dealer').should('be.visible');
      cy.contains('Balance').should('be.visible');
      cy.contains('button', 'New Round').should('be.visible');
    });

    cy.contains('button', 'New Round').click();
    cy.contains('Place your bet to begin.').should('be.visible');
    cy.contains('button', 'Deal cards').should('be.enabled');
  });

  it('opens and closes the navigation menu', () => {
    cy.get('button[aria-label="Menu"]').click();
    cy.get('nav[aria-label="Navigation menu"]').should('be.visible');
    cy.contains('Rules').should('be.visible');

    cy.get('button[aria-label="Close menu"]').click();
    cy.get('nav[aria-label="Navigation menu"]').should('not.exist');
  });
});
