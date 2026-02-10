/** Todo App - Persistence Test */

describe('Todo App - Data Persistence', () => {
    beforeEach(() => {
        cy.visit('/');
        cy.clearLocalStorage();
        cy.reload();
    });

    it('should persist todos after page reload', () => {
        cy.get('.todo-input').type('Persistent Todo 1');
        cy.get('.todo-submit-button').click();
        cy.get('.todo-input').type('Persistent Todo 2');
        cy.get('.todo-submit-button').click();
        cy.get('.todo-input').type('Persistent Todo 3');
        cy.get('.todo-submit-button').click();
        cy.get('.todo-list > .todo-item > .todo-content > .todo-text').should('have.length', 3);

        cy.reload();

        cy.get('.todo-list > .todo-item > .todo-content > .todo-text').should('have.length', 3);
        cy.get('.todo-list > .todo-item > .todo-content > .todo-text').then(items => {
            const texts = [...items].map(item => item.innerText);
            expect(texts).to.deep.equal(['Persistent Todo 3', 'Persistent Todo 2', 'Persistent Todo 1']);
        });
    });

    it('should persist completed status after page reload', () => {
        cy.get('.todo-input').type('Todo 1');
        cy.get('.todo-submit-button').click();
        cy.get('.todo-input').type('Todo 2');
        cy.get('.todo-submit-button').click();
        cy.get('.todo-input').type('Todo 3');
        cy.get('.todo-submit-button').click();
        cy.get('.todo-item').eq(0).find('.todo-checkbox').click();
        cy.get('.todo-item').eq(2).find('.todo-checkbox').click();
        cy.reload();
        cy.get('.todo-item').eq(0).find('.todo-checkbox').should('be.checked');
        cy.get('.todo-item').eq(2).find('.todo-checkbox').should('be.checked');
        cy.get('.todo-item').eq(1).find('.todo-checkbox').should('not.be.checked');
    });

    it('should handle localStorage clear correctly', () => {
        cy.get('.todo-input').type('Todo before clear');
        cy.get('.todo-submit-button').click();
        cy.get('.todo-list > .todo-item').should('have.length', 1);
        cy.window().then((win) => {
            win.localStorage.clear();
        });
        cy.reload();
        cy.get('.todo-list > .todo-item').should('have.length', 0);
        cy.get('.todo-input').type('New Todo after clear');
        cy.get('.todo-submit-button').click();
        cy.get('.todo-list > .todo-item').should('have.length', 1);
    });

    it('should persist todos after browser restart', () => {
        cy.get('.todo-input').type('Persistent Todo A');
        cy.get('.todo-submit-button').click();
        cy.get('.todo-input').type('Persistent Todo B');
        cy.get('.todo-submit-button').click();
        cy.get('.todo-list > .todo-item > .todo-content > .todo-text').should('have.length', 2);
        cy.reload();

        cy.get('.todo-list > .todo-item > .todo-content > .todo-text').should('have.length', 2);
        cy.get('.todo-list > .todo-item > .todo-content > .todo-text').then(items => {
            const texts = [...items].map(item => item.innerText);
            expect(texts).to.deep.equal(['Persistent Todo B', 'Persistent Todo A']);
        });
    });

    it('should persist order of todos after page reload', () => {
        cy.get('.todo-input').type('Todo 1');
        cy.get('.todo-submit-button').click();
        cy.get('.todo-input').type('Todo 2');
        cy.get('.todo-submit-button').click();
        cy.get('.todo-input').type('Todo 3');
        cy.get('.todo-submit-button').click();
        cy.get('.todo-list > .todo-item > .todo-content > .todo-text').should('have.length', 3);

        cy.get('.todo-list > .todo-item > .todo-content > .todo-text').then(items => {
            const texts = [...items].map(item => item.innerText);
            expect(texts).to.deep.equal(['Todo 3', 'Todo 2', 'Todo 1']);
        });
        
        cy.reload();

        cy.get('.todo-list > .todo-item > .todo-content > .todo-text').then(items => {
            const texts = [...items].map(item => item.innerText);
            expect(texts).to.deep.equal(['Todo 3', 'Todo 2', 'Todo 1']);
        });
    });

    it('should persist deletions after page reload', () => {
        cy.get('.todo-input').type('Todo to be deleted 1');
        cy.get('.todo-submit-button').click();
        cy.get('.todo-input').type('Todo to be deleted 2');
        cy.get('.todo-submit-button').click();
        cy.get('.todo-input').type('Todo to be deleted 3');
        cy.get('.todo-submit-button').click();
        cy.get('.todo-list > .todo-item > .todo-content > .todo-text').should('have.length', 3);
        cy.get('.todo-item').eq(1).find('.todo-delete-button').click();
        cy.get('.todo-list > .todo-item > .todo-content > .todo-text').should('have.length', 2);
        cy.reload();
        cy.get('.todo-list > .todo-item > .todo-content > .todo-text').should('have.length', 2);
        const texts = [];
        cy.get('.todo-list > .todo-item > .todo-content > .todo-text').each(($el) => {
            texts.push($el.text());
        }).then(() => {
            expect(texts).to.deep.equal(['Todo to be deleted 3', 'Todo to be deleted 1']);
        });
    });
});