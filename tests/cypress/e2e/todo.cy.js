/** Todo App - Basic functionality test */
describe('Todo App - Basic Functionality', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.clearLocalStorage();
    cy.reload();
  });

  it('should load the application', () => {
    cy.get('.todo-input').should('be.visible');
    cy.get('.todo-submit-button').should('be.visible');
    cy.contains('Todo App').should('be.visible');
  });

  it('should show empty state when no todos', () => {
    cy.get('.empty-state').should('be.visible');
  });

  it('should add a new todo', () => {
    cy.get('.todo-input').type('New Todo');
    cy.get('.todo-submit-button').click();
    cy.contains('New Todo').should('exist');
  });

  it('should mark a todo as complete', () => {
    cy.get('.todo-input').type('Complete me');
    cy.get('.todo-submit-button').click();
    cy.contains('.todo-item', 'Complete me').find('.todo-checkbox').click();
    cy.contains('.todo-item', 'Complete me').should('have.class', 'completed');
  });

  it('should delete a todo', () => {
    cy.get('.todo-input').type('Delete me');
    cy.get('.todo-submit-button').click();
    cy.contains('.todo-item', 'Delete me').find('.todo-delete-button').click();
    cy.contains('.todo-item', 'Delete me').should('not.exist');
  });

  it('should add multiple todos', () => {
    cy.get('.todo-input').type('Learn Selenium');
    cy.get('.todo-submit-button').click();
    cy.get('.todo-input').type('Learn Cypress');
    cy.get('.todo-submit-button').click();
    cy.get('.todo-input').type('Learn Playwright');
    cy.get('.todo-submit-button').click();
    cy.get('.todo-list > .todo-item').should('have.length', 3);
  });

  it('should display correct todo count', () => {
    cy.get('.todo-input').type('Todo 1');
    cy.get('.todo-submit-button').click();
    cy.get('.todo-input').type('Todo 2');
    cy.get('.todo-submit-button').click();
    cy.contains('.filter-buttons button', 'Completed').find('.count').should('contain', '0');
  });

  it('should display correct filter count', () => {
    cy.get('.todo-input').type('Todo 1');
    cy.get('.todo-submit-button').click();
    cy.get('.todo-input').type('Todo 2');
    cy.get('.todo-submit-button').click();
    cy.get('.todo-input').type('Todo 3');
    cy.get('.todo-submit-button').click();

    cy.contains('.filter-buttons button', 'All').find('.count').should('contain', '3');
    cy.contains('.filter-buttons button', 'Active').find('.count').should('contain', '3');
    cy.contains('.filter-buttons button', 'Completed').find('.count').should('contain', '0');

    cy.get('.todo-item').first().find('.todo-checkbox').click();

    cy.contains('.filter-buttons button', 'All').find('.count').should('contain', '3');
    cy.contains('.filter-buttons button', 'Active').find('.count').should('contain', '2');
    cy.contains('.filter-buttons button', 'Completed').find('.count').should('contain', '1');
  });

  it('should filter todos correctly', () => {
    cy.get('.todo-input').type('Active todo');
    cy.get('.todo-submit-button').click();
    cy.get('.todo-input').type('Complete todo');
    cy.get('.todo-submit-button').click();

    // Mark second one as complete
    cy.get('.todo-item').first().find('.todo-checkbox').click();

    // Click "Active" filter
    cy.contains('.filter-buttons button', 'Active').click();
    cy.get('.todo-list > .todo-item').should('have.length', 1);
    cy.contains('.todo-item', 'Active todo').should('be.visible');

    // Click "Completed" filter
    cy.contains('.filter-buttons button', 'Completed').click();
    cy.get('.todo-list > .todo-item').should('have.length', 1);
    cy.contains('.todo-item', 'Complete todo').should('be.visible');

    // Click "All" filter
    cy.contains('.filter-buttons button', 'All').click();
    cy.get('.todo-list > .todo-item').should('have.length', 2);
  });
});