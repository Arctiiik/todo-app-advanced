/** Todo App - Filters Test */

describe('Todo App - Filters', () => {
    beforeEach(() => {
        cy.visit('/');
        cy.clearLocalStorage();
        cy.reload();

        cy.get('.todo-input').type('Review code');
        cy.get('.todo-submit-button').click();
        cy.get('.todo-input').type('Write tests');
        cy.get('.todo-submit-button').click();
        cy.get('.todo-input').type('Learn Selenium');
        cy.get('.todo-submit-button').click();
        cy.get('.todo-input').type('Buy groceries');
        cy.get('.todo-submit-button').click();
    });

    it('should show all todos by default', () => {
        cy.get('.todo-list > .todo-item > .todo-content > .todo-text').should('have.length', 4);
    });

    it('should show all todos when "All" filter is selected', () => {
    cy.contains('.filter-buttons button', 'All').click();
    cy.get('.todo-list > .todo-item > .todo-content > .todo-text').should('have.length', 4);
    });

    it('should show only active todos when "Active" filter is selected', () => {
        cy.get('.todo-item').eq(1).find('.todo-checkbox').click();
        cy.contains('.filter-buttons button', 'Active').click();
        cy.get('.todo-list > .todo-item > .todo-content > .todo-text').should('have.length', 3);
        cy.get('.todo-list > .todo-item > .todo-content > .todo-text').then(items => {
            const texts = [...items].map(item => item.innerText);
            expect(texts).to.deep.equal(['Buy groceries', 'Write tests', 'Review code']);
        });
    });

    it('should show only completed todos when "Completed" filter is selected', () => {
        cy.get('.todo-item').eq(0).find('.todo-checkbox').click();
        cy.get('.todo-item').eq(2).find('.todo-checkbox').click();
        cy.contains('.filter-buttons button', 'Completed').click();
        cy.get('.todo-list > .todo-item > .todo-content > .todo-text').should('have.length', 2);
        cy.get('.todo-list > .todo-item > .todo-content > .todo-text').then(items => {
            const texts = [...items].map(item => item.innerText);
            expect(texts).to.deep.equal(['Buy groceries', 'Write tests']);
        });
    });

    it('should switch filters correctly', () => {
        cy.get('.todo-item').eq(3).find('.todo-checkbox').click();
        cy.contains('.filter-buttons button', 'Completed').click();
        cy.get('.todo-list > .todo-item > .todo-content > .todo-text').should('have.length', 1);
        cy.get('.todo-list > .todo-item > .todo-content > .todo-text').first().should('have.text', 'Review code');
        cy.contains('.filter-buttons button', 'Active').click();
        cy.get('.todo-list > .todo-item > .todo-content > .todo-text').should('have.length', 3);
        cy.get('.todo-list > .todo-item > .todo-content > .todo-text').then(items => {
            const texts = [...items].map(item => item.innerText);
            expect(texts).to.deep.equal(['Buy groceries', 'Learn Selenium', 'Write tests']);
        });
    });

    it('should add a new active todo and see it in Active filter', () => {
        cy.get('.todo-input').type('New active todo');
        cy.get('.todo-submit-button').click();
        cy.contains('.filter-buttons button', 'Active').click();
        cy.get('.todo-list > .todo-item > .todo-content > .todo-text').should('have.length', 5);
        cy.get('.todo-list > .todo-item > .todo-content > .todo-text').first().should('have.text', 'New active todo');
    });

    it('should add a new completed todo and see it in Completed filter', () => {
        cy.get('.todo-input').type('New completed todo');
        cy.get('.todo-submit-button').click();
        cy.get('.todo-list > .todo-item').first().find('.todo-checkbox').click();
        cy.contains('.filter-buttons button', 'Completed').click();
        cy.get('.todo-list > .todo-item > .todo-content > .todo-text').should('have.length', 1);
        cy.get('.todo-list > .todo-item > .todo-content > .todo-text').last().should('have.text', 'New completed todo');
    });
});