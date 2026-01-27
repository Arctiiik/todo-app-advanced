/**
 * Todo App - Basic functionality tests
 */

const { createDriver, quitDriver } = require('../utils/driver');
const TodoPage = require('../pages/TodoPage');

// ✅ Set timeout globally for this file
jest.setTimeout(60000);

describe('Todo App - Basic Functionality', () => {
  let driver;
  let todoPage;

  // Setup: runs before all tests
  beforeAll(async () => {
    driver = await createDriver();
    todoPage = new TodoPage(driver);
    await todoPage.navigate();
    
    await driver.sleep(2000);
  });

  // Cleanup: runs after all tests
  afterAll(async () => {
    await quitDriver(driver);
  });

  // Test 1: Application loads successfully
  test('Should load the application', async () => {
    const title = await driver.getTitle();
    expect(title).toBeTruthy();
  });

  // Test 2: Shows empty state when no todos
  test('Should show empty state when no todos', async () => {
    const isEmpty = await todoPage.isEmptyStateDisplayed();
    expect(isEmpty).toBe(true);
  });

  // Test 3: Can add a todo
  test('Should add a new todo', async () => {
    await todoPage.addTodo('Learn Selenium');
    
    const count = await todoPage.getTodoCount();
    expect(count).toBe(1);
    
    const text = await todoPage.getTodoText(0);
    expect(text).toBe('Learn Selenium');
  });

  // Test 4: Can add multiple todos
  test('Should add multiple todos', async () => {
    await todoPage.addTodo('Learn Cypress');
    await todoPage.addTodo('Learn Playwright');
    
    const count = await todoPage.getTodoCount();
    expect(count).toBe(3);
  });

  // Test 5: Can mark todo as completed
  test('Should toggle todo completion', async () => {
    await todoPage.toggleTodo(0);
    
    const isCompleted = await todoPage.isTodoCompleted(0);
    expect(isCompleted).toBe(true);
  });

  // Test 6: Can unmark completed todo
  test('Should toggle todo back to active', async () => {
    await todoPage.toggleTodo(0);
    
    const isCompleted = await todoPage.isTodoCompleted(0);
    expect(isCompleted).toBe(false);
  });

  // Test 7: Can delete a todo
  test('Should delete a todo', async () => {
    const initialCount = await todoPage.getTodoCount();
    await todoPage.deleteTodo(0);
    
    const newCount = await todoPage.getTodoCount();
    expect(newCount).toBe(initialCount - 1);
  });
});