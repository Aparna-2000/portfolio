describe('portfolio', () => {
  beforeEach(() => cy.visit('/'));

  it('creates, starts and deletes a virtual machine in the remote', () => {
    cy.contains('a', 'Cloud console demo').click();
    cy.contains('web-frontend');
    cy.get('input').first().type('api-server');
    cy.contains('[role="combobox"]', 'Intel Xeon').click();
    cy.contains('[role="option"]', 'AMD EPYC 9654').click();
    cy.contains('button', 'Create').click();
    cy.contains('tr', 'api-server').should('contain', 'AMD EPYC 9654').and('contain', 'x86-64');
    cy.contains('[role="alert"]', 'Virtual machine api-server created.')
      .should('be.visible')
      .and('have.css', 'background-color', 'rgb(46, 125, 50)');

    cy.get('[aria-label="Start api-server"]').click();
    cy.contains('tr', 'api-server').should('contain', 'Starting');
    cy.contains('tr', 'api-server').should('contain', 'Running');
    cy.get('[aria-label="Stop api-server"]').should('exist');

    cy.get('[aria-label="Delete api-server"]').click();
    cy.contains('td', 'api-server').should('not.exist');
    cy.contains('[role="alert"]', 'Virtual machine api-server deleted.')
      .should('be.visible')
      .and('have.css', 'background-color', 'rgb(211, 47, 47)');
    // The banner has no timer: it is still there later and leaves only when dismissed.
    cy.wait(5000);
    cy.get('[role="alert"]').should('be.visible');
    cy.get('[role="alert"] [aria-label="Close"]').click();
    cy.get('[role="alert"]').should('not.exist');
  });

  it('switches language and back', () => {
    cy.contains('button', 'Japanese').click();
    cy.contains('職務経歴');
    cy.contains('button', 'English').click();
    cy.contains('Experience');
  });

  it('highlights a selected skill', () => {
    cy.contains('[role="button"]', 'Jenkins').click();
    cy.contains('[role="button"]', 'Jenkins').should('have.attr', 'aria-pressed', 'true');
  });

  it('switches to the light theme', () => {
    cy.get('[aria-label="Switch between light and dark"]').click();
    cy.get('body').should('have.css', 'background-color', 'rgb(247, 248, 245)');
  });

  it('links to the IEEE publication', () => {
    cy.contains('h2', 'Publication');
    cy.contains('a', 'Read on IEEE Xplore').should(
      'have.attr',
      'href',
      'https://ieeexplore.ieee.org/document/9753832',
    );
  });

  [
    { screen: 'phone', width: 375, share: 1 },
    { screen: 'tablet', width: 768, share: 0.5 },
    { screen: 'desktop', width: 1440, share: 0.25 },
  ].forEach(({ screen, width, share }) => {
    it(`fits the page and the banner to a ${screen} screen`, () => {
      cy.viewport(width, 800);
      cy.contains('a', 'Cloud console demo').click();
      cy.get('input').first().type('api-server');
      cy.contains('button', 'Create').click();
      // A scrollbar narrows the usable width, so measure the page rather than assume the viewport.
      cy.document().then((doc) => {
        const usable = doc.documentElement.clientWidth;
        cy.get('[role="alert"]')
          .invoke('outerWidth')
          .should('be.closeTo', usable * share, 2);
        expect(doc.documentElement.scrollWidth).to.be.lte(usable);
      });
    });
  });
});
