/** Todo app - Filter functionality tests */

const { createDriver, quitDriver } = require('../utils/driver');
const TodoPage = require('../pages/TodoPage');

// Set timeout globally for this file
jest.setTimeout(60000);

describe('Todo App - Filters', () => {
    let driver;
    let todoPage;

    beforeAll(async () => {
        driver = await createDriver();
        todoPage = new TodoPage(driver);
        await todoPage.navigate();
        await driver.sleep(1000);
    });

    afterAll(async () => {
        await quitDriver(driver);
    });

    beforeEach(async () => {
        // Reload page and clear data before each test
        await todoPage.navigate();
        await driver.executeScript('localStorage.clear();');
        await driver.navigate().refresh();
        await driver.sleep(1000);
    
        // Add fresh test todos
        await todoPage.addTodo('Review code');
        await driver.sleep(300);
        await todoPage.addTodo('Write tests');
        await driver.sleep(300);
        await todoPage.addTodo('Learn Selenium');
        await driver.sleep(300);
        await todoPage.addTodo('Buy groceries');
        await driver.sleep(500);
        
        // Verify we have 4 todos
        const count = await todoPage.getTodoCount();
        console.log(`✅ beforeEach: Created ${count} todos`);
        if (count !== 4) {
            throw new Error(`Expected 4 todos after setup, got ${count}`);
        }
    });

    test('Should show all todos when "All" filter is selected', async () => {
        await todoPage.clickFilter('all');
        const count = await todoPage.getTodoCount();
        expect(count).toBe(4);
    });

    test('Should show only active todos when "Active" filter is selected', async () => {
        await todoPage.toggleTodo(1); // Complete 'Learn Selenium'
        await todoPage.clickFilter('active');
        const count = await todoPage.getTodoCount();
        expect(count).toBe(3);

        const texts = [];
        for (let i = 0; i < count; i++) {
            const text = await todoPage.getTodoText(i);
            texts.push(text);
        }
        expect(texts).toEqual(['Buy groceries', 'Write tests', 'Review code']);
    });

    test('Should show only completed todos when "Completed" filter is selected', async () => {
        await todoPage.toggleTodo(0); // Complete 'Buy groceries'
        await todoPage.toggleTodo(2); // Complete 'Write tests'
        await todoPage.clickFilter('completed');
        const count = await todoPage.getTodoCount();
        expect(count).toBe(2);

        const texts = [];
        for (let i = 0; i < count; i++) {
            const text = await todoPage.getTodoText(i);
            texts.push(text);
        }
        expect(texts).toEqual(['Buy groceries', 'Write tests']);
    });

    test('Should switch filters correctly', async () => {
        await todoPage.toggleTodo(3); // Complete 'Review code'
        await todoPage.clickFilter('completed');

        let count = await todoPage.getTodoCount();
        expect(count).toBe(1);

        let text = await todoPage.getTodoText(0);
        expect(text).toBe('Review code');

        await todoPage.clickFilter('active');
        count = await todoPage.getTodoCount();
        expect(count).toBe(3);

        const texts = [];
        for (let i = 0; i < count; i++) {
            const t = await todoPage.getTodoText(i);
            texts.push(t);
        }
        expect(texts).toEqual(['Buy groceries', 'Learn Selenium', 'Write tests']);
    });

    test('Should clear completed todos when "Clear Completed" is clicked', async () => {
        await todoPage.toggleTodo(0); // Complete 'Buy groceries'
        await todoPage.toggleTodo(3); // Complete 'Review code'

        await todoPage.clearCompleted();
        const count = await todoPage.getTodoCount();
        expect(count).toBe(2);

        const texts = [];
        for (let i = 0; i < count; i++) {
            const text = await todoPage.getTodoText(i);
            texts.push(text);
        }
        expect(texts).toEqual(['Learn Selenium', 'Write tests']);
    });

        test('Should update counts correctly when toggling todos', async () => {
        await todoPage.clickFilter('all');
        await todoPage.toggleTodo(3); // Complete 'Review code'

        let count = await todoPage.getTodoCount();
        expect(count).toBe(4);
        await todoPage.clickFilter('completed');
        count = await todoPage.getTodoCount();
        expect(count).toBe(1);
        const text = await todoPage.getTodoText(0);
        expect(text).toBe('Review code');
    });

        test('Should maintain filter state after adding a new todo', async () => {
        await todoPage.clickFilter('active');
        await todoPage.addTodo('New active todo');

        const count = await todoPage.getTodoCount();
        expect(count).toBe(5);

        const texts = [];
        for (let i = 0; i < count; i++) {
            const text = await todoPage.getTodoText(i);
            texts.push(text);
        }
        expect(texts).toEqual(['New active todo', 'Buy groceries', 'Learn Selenium', 'Write tests', 'Review code']);
    });

});