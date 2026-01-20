/** Main application component */

import { useState, useEffect } from 'react';
import { useTodos } from './hooks/useTodos'
import { TodoForm } from './components/TodoForm'
import { TodoList } from './components/TodoList'
import { TodoFilters } from './components/TodoFilters'
import './App.css'

function App() {
  const {
    todos,
    filter,
    addTodo,
    deleteTodo,
    toggleTodo,
    editTodo,
    clearCompleted,
    setFilter,
    totalCount,
    activeCount,
    completedCount,
  } = useTodos()

  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved !== null) {
      return saved === 'true';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark-mode');
    } else {
      document.documentElement.classList.remove('dark-mode');
    }
    localStorage.setItem('darkMode', isDarkMode.toString());
  }, [isDarkMode]);
  
  return (
    <div className="app">
      <header className="app-header">
        <h1>Todo App</h1>
        <button
          className="dark-mode-toggle"
          onClick={() => setIsDarkMode(!isDarkMode)}
        >
          {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
        <p className="app-subtitle">Manage your tasks efficiently</p>
      </header>

      <main className='app-main'>
        <TodoForm onAdd={addTodo} />

        <TodoList
          todos={todos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />

        {totalCount > 0 && (
          <TodoFilters
            currentFilter={filter}
            onFilterChange={setFilter}
            totalCount={totalCount}
            activeCount={activeCount}
            completedCount={completedCount}
            onClearCompleted={clearCompleted}
          />
        )}

        <p className="app-info">
          You have {totalCount} {totalCount === 1 ? 'todo' : 'todos'} in total,{' '}
          {activeCount} {activeCount === 1 ? 'active' : 'active todos'}, and{' '}
          {completedCount} {completedCount === 1 ? 'completed' : 'completed todos'}.
        </p>

        <p className='app-info'>
          Double-click to edit a todo.
        </p>
      </main>

      <footer className="app-footer">
        <p>First React App by Quentin Rivoal. Created for testing training with Cypress, Playwright and Selenium</p>
        <p>© 2026 Todo App. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
