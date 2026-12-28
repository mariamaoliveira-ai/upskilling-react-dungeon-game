describe('Dungeon Deck Smoke Tests', () => {
  it('visits the homepage and verifies Dungeon Deck title is visible', () => {
    cy.visit('/');
    cy.contains('h1', 'Dungeon Deck').should('be.visible');
  });

  it('renders with dark background styling', () => {
    cy.visit('/');
    cy.get('#root > div').should('have.class', 'bg-slate-950');
  });
});
