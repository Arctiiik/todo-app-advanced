/** Todo App - Dark Mode Test */

describe('Todo App - Dark Mode', () => {
    beforeEach(() => {
        cy.visit('/');
        cy.clearLocalStorage();
        cy.reload();
    });

    it('should start in light mode by default', () => {
        cy.contains('🌙 Dark Mode').should('be.visible');
    });

    it('should toggle dark mode', () => {
        cy.get('.dark-mode-toggle').click();
        cy.contains('☀️ Light Mode').should('be.visible');
    });

    it('should toggle back to light mode', () => {
        cy.get('.dark-mode-toggle').click();
        cy.contains('☀️ Light Mode').should('be.visible');
        cy.get('.dark-mode-toggle').click();
        cy.contains('🌙 Dark Mode').should('be.visible');
    });

    it('should persist dark mode after page reload', () => {
        cy.get('.dark-mode-toggle').click();
        cy.contains('☀️ Light Mode').should('be.visible');
        cy.reload();
        cy.contains('☀️ Light Mode').should('be.visible');
    });

    it('should persist light mode after page reload', () => {
        cy.contains('🌙 Dark Mode').should('be.visible');
        cy.reload();
        cy.contains('🌙 Dark Mode').should('be.visible');
    });

    it('should show correct theme toggle icon', () => {
        cy.get('.dark-mode-toggle').should('contain', '🌙');
        cy.get('.dark-mode-toggle').click();

        cy.get('.dark-mode-toggle').should('contain', '☀️');
    });

    it('should maintain todos when switching themes', () => {
        cy.get('.todo-input').type('Test todo');
        cy.get('.todo-submit-button').click();

        cy.get('.dark-mode-toggle').click();
        cy.get('.todo-item').should('have.length', 1);

        cy.get('.dark-mode-toggle').click();
        cy.get('.todo-item').should('have.length', 1);
    });
});