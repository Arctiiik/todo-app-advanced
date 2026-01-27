/** Persistence tests */

const { createDriver, createDriverWithProfile, quitDriver } = require('../utils/driver');
const TodoPage = require('../pages/TodoPage');

// Set timeout globally for this file
jest.setTimeout(60000);

describe('Todo App - Data Persistence', () => {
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

    test('Should start with an empty list on first load', async () => {
        const count = await todoPage.getTodoCount();
        expect(count).toBe(0);

        const isEmpty = await todoPage.isEmptyStateDisplayed();
        expect(isEmpty).toBe(true);
    });

    test('Should persist todos after page reload', async () => {
        await todoPage.navigate();
        await driver.sleep(1000);

        await driver.executeScript('localStorage.clear();');
        await driver.navigate().refresh();
        await driver.sleep(1000);
        
        await todoPage.addTodo('Persistent Todo 1');
        await todoPage.addTodo('Persistent Todo 2');
        await todoPage.addTodo('Persistent Todo 3');

        let count = await todoPage.getTodoCount();
        expect(count).toBe(3);

        await driver.navigate().refresh();
        await driver.sleep(1000);

        count = await todoPage.getTodoCount();
        expect(count).toBe(3);

        const texts = [];
        for (let i = 0; i < count; i++) {
            const text = await todoPage.getTodoText(i);
            texts.push(text);
        }
        expect(texts).toEqual(['Persistent Todo 3', 'Persistent Todo 2', 'Persistent Todo 1']);
    });

    test('Should persist completed status after page reload', async () => {
        await todoPage.toggleTodo(0);
        await todoPage.toggleTodo(2);

        let isCompleted1 = await todoPage.isTodoCompleted(0);
        let isCompleted2 = await todoPage.isTodoCompleted(1);
        let isCompleted3 = await todoPage.isTodoCompleted(2);

        expect(isCompleted1).toBe(true);
        expect(isCompleted2).toBe(false);
        expect(isCompleted3).toBe(true);

        await driver.navigate().refresh();
        await driver.sleep(1000);

        isCompleted1 = await todoPage.isTodoCompleted(0);
        isCompleted2 = await todoPage.isTodoCompleted(1);
        isCompleted3 = await todoPage.isTodoCompleted(2);

        expect(isCompleted1).toBe(true);
        expect(isCompleted2).toBe(false);
        expect(isCompleted3).toBe(true);
    });

    test('Should persist order of todos after page reload', async () => {
        await todoPage.navigate();
        await driver.sleep(1000);

        await driver.executeScript('localStorage.clear();');
        await driver.navigate().refresh();
        await driver.sleep(1000);
        
        await todoPage.addTodo('Todo 1');
        await todoPage.addTodo('Todo 2');
        await todoPage.addTodo('Todo 3');

        let texts = [];
        for (let i = 0; i < 3; i++) {
            const text = await todoPage.getTodoText(i);
            texts.push(text);
        }

        expect(texts).toEqual(['Todo 3', 'Todo 2', 'Todo 1']);

        await driver.navigate().refresh();
        await driver.sleep(1000);

        texts = [];
        for (let i = 0; i < 3; i++) {
            const text = await todoPage.getTodoText(i);
            texts.push(text);
        }
        expect(texts).toEqual(['Todo 3', 'Todo 2', 'Todo 1']);
    });

    test('Should persist deletions after page reload', async () => {
        await todoPage.navigate();
        await driver.sleep(1000);

        await driver.executeScript('localStorage.clear();');
        await driver.navigate().refresh();
        await driver.sleep(1000);
        
        await todoPage.addTodo('Todo to be deleted 1');
        await todoPage.addTodo('Todo to be deleted 2');
        await todoPage.addTodo('Todo to be deleted 3');

        let count = await todoPage.getTodoCount();
        expect(count).toBe(3);

        await todoPage.deleteTodo(1); // Delete the second todo

        count = await todoPage.getTodoCount();
        expect(count).toBe(2);

        await driver.navigate().refresh();
        await driver.sleep(1000);

        count = await todoPage.getTodoCount();
        expect(count).toBe(2);

        const texts = [];
        for (let i = 0; i < count; i++) {
            const text = await todoPage.getTodoText(i);
            texts.push(text);
        }
        expect(texts).toEqual(['Todo to be deleted 3', 'Todo to be deleted 1']);
    });

    test('Should work correctly after clearing and reloading', async () => {
        await todoPage.navigate();
        await driver.sleep(1000);

        await driver.executeScript('localStorage.clear();');
        await driver.navigate().refresh();
        await driver.sleep(1000);
        
        await todoPage.addTodo('Todo 1');
        await todoPage.addTodo('Todo 2');

        await driver.executeScript('localStorage.clear();');

        await driver.navigate().refresh();
        await driver.sleep(1000);

        const count = await todoPage.getTodoCount();
        expect(count).toBe(0);

        const isEmpty = await todoPage.isEmptyStateDisplayed();
        expect(isEmpty).toBe(true);

        await todoPage.addTodo('New Todo after clear');
        const newCount = await todoPage.getTodoCount();
        expect(newCount).toBe(1);
        
        await quitDriver(driver);
    });

    test('Should persist todos after browser restart', async () => {
        driver = await createDriverWithProfile();
        todoPage = new TodoPage(driver);
        await todoPage.navigate();
        await driver.sleep(2000);

        await driver.executeScript('localStorage.clear();');
        await driver.navigate().refresh();
        await driver.sleep(1000);

        await todoPage.addTodo('Persistent Todo 1');
        await todoPage.addTodo('Persistent Todo 2');
        await todoPage.addTodo('Persistent Todo 3');

        let count = await todoPage.getTodoCount();
        expect(count).toBe(3);

        console.log('✅ Added 3 todos, closing browser...');

        // Close browser (data saved to profile)
        await quitDriver(driver);
        await new Promise(resolve => setTimeout(resolve, 2000));

        console.log('🔄 Reopening browser with same profile...');

        // Reopen browser with SAME profile
        driver = await createDriverWithProfile();
        todoPage = new TodoPage(driver);
        await todoPage.navigate();
        await driver.sleep(3000);

        // Check persistence
        count = await todoPage.getTodoCount();
        console.log(`📊 Found ${count} todos after restart`);
        expect(count).toBe(3);

        const texts = [];
        for (let i = 0; i < count; i++) {
            const text = await todoPage.getTodoText(i);
            texts.push(text);
        }
        expect(texts).toEqual(['Persistent Todo 3', 'Persistent Todo 2', 'Persistent Todo 1']);

        console.log('✅ Persistence test passed!');
        await quitDriver(driver);
    });

    test('Should persist completed status after browser restart', async () => {
        driver = await createDriverWithProfile();
        todoPage = new TodoPage(driver);
        await todoPage.navigate();
        await driver.sleep(2000);

        await driver.executeScript('localStorage.clear();');
        await driver.navigate().refresh();
        await driver.sleep(1000);

        await todoPage.addTodo('Persistent Todo 1');
        await todoPage.addTodo('Persistent Todo 2');
        await todoPage.addTodo('Persistent Todo 3');
        
        await todoPage.toggleTodo(1);

        let isCompleted1 = await todoPage.isTodoCompleted(0);
        let isCompleted2 = await todoPage.isTodoCompleted(1);
        let isCompleted3 = await todoPage.isTodoCompleted(2);

        expect(isCompleted1).toBe(false);
        expect(isCompleted2).toBe(true);
        expect(isCompleted3).toBe(false);

        // Close browser (data saved to profile)
        await quitDriver(driver);
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Reopen browser with SAME profile
        driver = await createDriverWithProfile();
        todoPage = new TodoPage(driver);
        await todoPage.navigate();
        await driver.sleep(3000);

        isCompleted1 = await todoPage.isTodoCompleted(0);
        isCompleted2 = await todoPage.isTodoCompleted(1);
        isCompleted3 = await todoPage.isTodoCompleted(2);

        expect(isCompleted1).toBe(false);
        expect(isCompleted2).toBe(true);
        expect(isCompleted3).toBe(false);
        
        await quitDriver(driver);
    });
});