describe('portfolio', () => {
  it('loads the remote and creates a virtual machine', () => {
    cy.visit('/');
    cy.contains('a', 'Cloud console demo').click();
    cy.contains('web-frontend');
    cy.get('input').first().type('api-server');
    cy.contains('button', 'Create').click();
    cy.contains('td', 'api-server');
  });
  it('switches language', () => {
    cy.visit('/');
    cy.contains('button', 'Japanese').click();
    cy.contains('職務経歴');
  });
});
