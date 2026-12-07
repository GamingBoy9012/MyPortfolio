
describe('Portfolio Website', () => {
    it('displays the homepage and navigates to About Me', () => {
        cy.visit('/');

        cy.contains('h1', 'Welcome to My Portfolio').should('be.visible');

        cy.contains('Learn More About Me').click();

        cy.url().should('include', '/about');

        cy.contains('h1', 'About Me').should('be.visible');
    });
});
