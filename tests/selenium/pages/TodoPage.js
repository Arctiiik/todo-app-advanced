/**
 * TodoPage - Page Object Model for the Todo App
 * Encapsulates all interactions with the Todo application
 */

const { By, until } = require('selenium-webdriver');

class TodoPage {
  constructor(driver) {
    this.driver = driver;
    
    // Locators - CSS selectors for all elements
    this.locators = {
      // Form elements
      todoInput: By.css('.todo-input'),
      addButton: By.css('.todo-submit-button'),
      
      // Todo list and items
      todoList: By.css('.todo-list'),
      todoItems: By.css('.todo-list > .todo-item'),
      todoText: By.css('.todo-text'),
      todoCheckbox: By.css('.todo-checkbox'),
      deleteButton: By.css('.todo-delete-button'),
      
      // Filters
      allFilter: By.xpath("//button[contains(text(), 'All')]"),
      activeFilter: By.xpath("//button[contains(text(), 'Active')]"),
      completedFilter: By.xpath("//button[contains(text(), 'Completed')]"),
      clearCompleted: By.css('.clear-completed'),
      
      // Stats
      todoCount: By.css('.todo-count'),
      
      // Theme toggle
      themeToggle: By.css('.dark-mode-toggle'),
      
      // Empty state
      emptyState: By.css('.empty-state'),
    };
  }

  /**
   * Navigate to the application
   * @param {string} url - Application URL
   */
  async navigate(url = 'http://localhost:5173') {
    await this.driver.get(url);
    // Wait for the page to load
    await this.driver.wait(until.elementLocated(this.locators.todoInput), 10000);
  }

  /**
   * Add a new todo
   * @param {string} text - Todo text
   */
  async addTodo(text) {
    try {
      const input = await this.driver.findElement(this.locators.todoInput);
      console.log('✅ Found input');

      await input.clear();
      await input.sendKeys(text);
      console.log('✅ Typed text');

      const addBtn = await this.driver.findElement(this.locators.addButton);
      console.log('✅ Found add button');

      await addBtn.click();
      console.log('✅ Clicked add button');

      // Wait a bit for the animation
      await this.driver.sleep(300);
      console.log('✅ Todo added successfully');
    } catch (error) {
      console.error('❌ Error adding todo:', error.message);
      throw error;
    }
  }

  /**
   * Get all todo items
   * @returns {Promise<WebElement[]>}
   */
  async getTodoItems() {
    try {
      const items = await this.driver.findElements(this.locators.todoItems);
      console.log(`📦 Found ${items.length} todo items in DOM`);
      return items;
    } catch (error) {
      console.error('❌ Error getting todo items:', error.message);
      return [];
    }
  }

  /**
   * Get the count of todos
   * @returns {Promise<number>}
   */
  async getTodoCount() {
    const items = await this.getTodoItems();
    const visibleCount = items.length;
    console.log(`📊 Todo count: ${visibleCount}`);
    return visibleCount;
  }

  /**
   * Get the text of a specific todo
   * @param {number} index - Todo index (0-based)
   * @returns {Promise<string>}
   */
  async getTodoText(index) {
    const items = await this.getTodoItems();
    if (index >= items.length) {
      throw new Error(`Todo index ${index} out of bounds (${items.length} items)`);
    }
    const textElement = await items[index].findElement(this.locators.todoText);
    const text = await textElement.getText();
    console.log(`📝 Item[${index}] text: "${text}"`);
    return text;
  }

  /**
   * Toggle a todo's completed status
   * @param {number} index - Todo index (0-based)
   */
  async toggleTodo(index) {
    const items = await this.getTodoItems();
    if (!items[index]) {
      throw new Error(`Cannot toggle todo at index ${index}. Only ${items.length} items found.`);
    }
    const checkbox = await items[index].findElement(this.locators.todoCheckbox);
    await checkbox.click();
    await this.driver.sleep(200); // Wait for animation
  }

  /**
   * Check if a todo is completed
   * @param {number} index - Todo index (0-based)
   * @returns {Promise<boolean>}
   */
  async isTodoCompleted(index) {
    const items = await this.getTodoItems();
    const className = await items[index].getAttribute('class');
    return className.includes('completed');
  }

  /**
   * Delete a todo
   * @param {number} index - Todo index (0-based)
   */
  async deleteTodo(index) {
    const items = await this.getTodoItems();
    // Hover over the item to make delete button visible
    const actions = this.driver.actions({ async: true });
    await actions.move({ origin: items[index] }).perform();
    
    const deleteBtn = await items[index].findElement(this.locators.deleteButton);
    await deleteBtn.click();
    await this.driver.sleep(200);
  }

  /**
   * Click on a filter button
   * @param {'all'|'active'|'completed'} filter - Filter name
   */
  async clickFilter(filter) {
    let locator;
    switch(filter) {
      case 'all':
        locator = this.locators.allFilter;
        break;
      case 'active':
        locator = this.locators.activeFilter;
        break;
      case 'completed':
        locator = this.locators.completedFilter;
        break;
      default:
        throw new Error(`Unknown filter: ${filter}`);
    }
    
    const filterBtn = await this.driver.findElement(locator);
    await filterBtn.click();
    await this.driver.sleep(200);
  }

  /**
   * Clear all completed todos
   */
  async clearCompleted() {
    const clearBtn = await this.driver.findElement(this.locators.clearCompleted);
    await clearBtn.click();
    await this.driver.sleep(200);
  }

  /**
   * Toggle dark mode
   */
  async toggleDarkMode() {
    const toggle = await this.driver.findElement(this.locators.themeToggle);
    await toggle.click();
    await this.driver.sleep(300); // Wait for transition
  }

  /**
   * Check if dark mode is active
   * @returns {Promise<boolean>}
   */
  async isDarkMode() {
    const html = await this.driver.findElement(By.css('html'));
    const className = await html.getAttribute('class');
    return className.includes('dark-mode');
  }

  /**
   * Check if empty state is displayed
   * @returns {Promise<boolean>}
   */
  async isEmptyStateDisplayed() {
    try {
      const emptyState = await this.driver.findElement(this.locators.emptyState);
      return await emptyState.isDisplayed();
    } catch (error) {
      return false;
    }
  }

  /**
   * Get the active count text
   * @returns {Promise<string>}
   */
  async getActiveCountText() {
    const countElement = await this.driver.findElement(this.locators.todoCount);
    return await countElement.getText();
  }

  /**
   * Sleep for a given duration
   * @param {number} ms - Milliseconds to sleep
   */
  async sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

module.exports = TodoPage;module.exports = TodoPage;