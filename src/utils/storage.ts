/**
 * localStorage utilities for persisting todos
 */

import type { Todo } from '../types/todo.types';

const STORAGE_KEY = 'todo-app:todos';

/**
 * Saves todos array to localStorage
 */
export const saveTodos = (todos: Todo[]): void => {
  try {
    const jsonString = JSON.stringify(todos);
    localStorage.setItem(STORAGE_KEY, jsonString);
  } catch (error) {
    console.error('Error saving todos to localStorage:', error);
  }
};

/**
 * Loads todos from localStorage
 * Returns empty array if nothing is stored or on error
 */
export const loadTodos = (): Todo[] => {
  try {
    const jsonString = localStorage.getItem(STORAGE_KEY);
    
    if (!jsonString) {
      return [];
    }
    
    return JSON.parse(jsonString);
  } catch (error) {
    console.error('Error loading todos from localStorage:', error);
    return [];
  }
};

/**
 * Clears all todos from localStorage
 */
export const clearTodos = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing todos from localStorage:', error);
  }
};