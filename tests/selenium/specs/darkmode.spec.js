/** Todo app - Dark mode tests */

const { createDriver, quitDriver } = require('../utils/driver');
const TodoPage = require('../pages/TodoPage');
const { By } = require('selenium-webdriver');

// Set timeout globally for this file
jest.setTimeout(60000);

describe('Todo App - Dark Mode', () => {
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
        // Ensure dark mode is off before each test
        const body = await driver.findElement(By.css('body'));
        const className = await body.getAttribute('class');
        if (className.includes('dark-mode')) {
            await todoPage.toggleDarkMode();
        }
    });

    test('Should toggle to dark mode', async () => {
        await todoPage.toggleDarkMode();
        await todoPage.sleep(500);

        const isDark = await todoPage.isDarkMode();
        expect(isDark).toBe(true);
    });

    test('Should toggle back to light mode', async () => {
        let isDark = await todoPage.isDarkMode();
        if (!isDark) {
            await todoPage.toggleDarkMode();
            await todoPage.sleep(500);
        }

        await todoPage.toggleDarkMode();
        await todoPage.sleep(500);

        isDark = await todoPage.isDarkMode();
        expect(isDark).toBe(false);
    });

    test('Should persist dark mode after page reload', async () => {
        let isDark = await todoPage.isDarkMode();
        if (!isDark) {
            await todoPage.toggleDarkMode();
            await todoPage.sleep(500);
        }

        await todoPage.navigate(); // Reload the page
        await todoPage.sleep(1000);

        isDark = await todoPage.isDarkMode();
        expect(isDark).toBe(true);
    });

    test('Should persist light mode after page reload', async () => {
        let isDark = await todoPage.isDarkMode();
        if (isDark) {
            await todoPage.toggleDarkMode();
            await todoPage.sleep(500);
        }

        await todoPage.navigate(); // Reload the page
        await todoPage.sleep(1000);

        isDark = await todoPage.isDarkMode();
        expect(isDark).toBe(false);
    });

    test('Should switch themes correctly multiple times', async () => {
        for (let i = 0; i < 3; i++) {
            await todoPage.toggleDarkMode();
            await todoPage.sleep(500);
            let isDark = await todoPage.isDarkMode();
            expect(isDark).toBe(i % 2 === 0);
        }
    });

    test('Should change background color when toggling dark mode', async () => {
        let isDark = await todoPage.isDarkMode();
        let body = await driver.findElement(By.css('body'));
        
        if (isDark) {
            await todoPage.toggleDarkMode();
            await todoPage.sleep(500);        
        }
        
        body = await driver.findElement(By.css('body'));
        const lightBg = await body.getCssValue('background-color');

        await todoPage.toggleDarkMode();
        await todoPage.sleep(500);

        body = await driver.findElement(By.css('body'));
        const darkBg = await body.getCssValue('background-color');
        expect(lightBg).not.toBe(darkBg);
    });

    test('Should retain todos when switching themes', async () => {
        await todoPage.addTodo('Test dark mode todo');
        let count = await todoPage.getTodoCount();
        expect(count).toBe(1);

        await todoPage.toggleDarkMode();
        await todoPage.sleep(500);

        count = await todoPage.getTodoCount();
        expect(count).toBe(1);

        const text = await todoPage.getTodoText(0);
        expect(text).toBe('Test dark mode todo');
    });

    test('Should show correct theme toggle icon', async () => {
        let isDark = await todoPage.isDarkMode();
        if (isDark) {
            await todoPage.toggleDarkMode();
            await todoPage.sleep(500);        
        }
        
        const themeToggle = await driver.findElement(By.css('.dark-mode-toggle'));

        let text = await themeToggle.getText();
        expect(text).toContain('🌙');

        await todoPage.toggleDarkMode();
        await todoPage.sleep(500);

        text = await themeToggle.getText();
        expect(text).toContain('☀️');
    });

    test('Should show empty state correctly in dark mode', async () => {
        // Clear all todos first
        const count = await todoPage.getTodoCount();
        for (let i = count - 1; i >= 0; i--) {
            await todoPage.deleteTodo(i);
        }

        await todoPage.toggleDarkMode();
        await todoPage.sleep(500);

        const isEmpty = await todoPage.isEmptyStateDisplayed();
        expect(isEmpty).toBe(true);
    });
});