# 📋 Todo App Advanced

A modern and elegant task management application built with React, TypeScript, and Vite. The app features a light theme and a midnight blue dark theme with a clean and intuitive user interface.

## Features

- **Add Tasks** - Easily create new tasks with an intuitive form
- **Edit Tasks** - Double-click a task to edit it inline
- **Delete Tasks** - Remove unnecessary tasks with one click
- **Mark as Completed** - Check off completed tasks
- **Filter Tasks** - Display all, only active, or only completed tasks
- **Clear Completed** - Remove all completed tasks in one action
- **Dark Mode** - Midnight blue theme for visual comfort
- **Local Persistence** - Tasks and preferences are automatically saved


## Tech Stack

### Frontend
- **React 18.3** - UI library
- **TypeScript 5.0** - Type safety
- **Vite** - Build tool and dev server
- **CSS Variables** - Theming system

### Testing
- **Selenium WebDriver** - E2E browser automation
- **Jest** - Test framework
- **ChromeDriver** - Chrome automation
- **Page Object Model** - Test architecture pattern

### Architecture
- **Clean Code** principles
- **Component-based** architecture
- **Custom Hooks** for state management
- **Utility functions** for localStorage


## Design

- **Cohesive Color Palette** : Primary blue with red accents for destructive actions
- **Light Mode** : White background and dark text for daytime
- **Midnight Blue Mode** : Midnight blue background (#0d1b2a) for nighttime
- **Smooth Animations** : Smooth transitions and pleasant visual effects
- **Responsive Design** : Works perfectly on mobile and desktop


## Installation

### Prerequisites

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0
- **Chrome browser** (for Selenium tests)

### Steps

```bash
# 1. Clone the repository
git clone <repository-url>
cd todo-app-advanced

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open your browser
# The app will be available at http://localhost:5173
```


## Available Scripts

```bash
# Start the development server
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview

# Check code with ESLint
npm run lint
```

### Testing
```bash
# Run all Selenium tests
npm run test:selenium

# Run tests in watch mode
npm run test:selenium:watch

# Run specific test suite
npx jest tests/selenium/specs/todo.spec.js --runInBand
```


## Test Coverage

The application includes **23+ automated tests** across 4 test suites:

### Basic Functionality (`todo.spec.js`)
- ✅ Application loading
- ✅ Empty state display
- ✅ Add single todo
- ✅ Add multiple todos
- ✅ Toggle todo completion
- ✅ Untoggle completed todo
- ✅ Delete todo

### Filters (`filters.spec.js`)
- ✅ Show all todos by default
- ✅ Filter active todos only
- ✅ Filter completed todos only
- ✅ Clear completed todos

### Dark Mode (`darkmode.spec.js`)
- ✅ Start in light mode
- ✅ Toggle to dark mode
- ✅ Toggle back to light mode
- ✅ Verify background color changes

### Persistence (`persistence.spec.js`)
- ✅ Persist todos after page reload
- ✅ Persist completed status
- ✅ Show empty state on first visit


## Project Structure
```
todo-app-advanced/
├── src/
│   ├── components/          # React components
│   │   ├── TodoForm.tsx     # Input form
│   │   ├── TodoItem.tsx     # Individual todo
│   │   ├── TodoList.tsx     # Todo container
│   │   └── TodoFilters.tsx  # Filter buttons
│   ├── hooks/
│   │   └── useTodos.ts      # Custom hook for todo logic
│   ├── types/
│   │   └── todo.types.ts    # TypeScript definitions
│   ├── utils/
│   │   └── storage.ts       # localStorage utilities
│   ├── App.tsx              # Main app component
│   ├── App.css              # Styles
│   └── main.tsx             # Entry point
├── tests/
│   └── selenium/
│       ├── specs/           # Test suites
│       │   ├── todo.spec.js
│       │   ├── filters.spec.js
│       │   ├── darkmode.spec.js
│       │   └── persistence.spec.js
│       ├── pages/
│       │   └── TodoPage.js  # Page Object Model
│       └── utils/
│           └── driver.js    # WebDriver config
├── package.json
├── tsconfig.json
├── vite.config.ts
└── jest.config.js
```


## Local Storage

The application uses `localStorage` to persist:
- ✅ Complete task list
- 🌓 Theme preference (light/dark)


## Usage

1. **Add a Task** : Type your task and click "Add"
2. **Edit a Task** : Double-click the task text
3. **Complete a Task** : Check the checkbox on the left
4. **Delete a Task** : Click the red "Delete" button
5. **Change Theme** : Click "☀️ Light Mode" or "🌙 Dark Mode" button
6. **Filter** : Use the filter buttons at the bottom to display "All", "Active", or "Completed"


## Statistics

The app displays in real-time:
- Total number of tasks
- Number of active tasks
- Number of completed tasks

## Color Palette

### Light Mode
- Primary : #1e88e5 (Blue)
- Danger : #e53935 (Red)
- Success : #43a047 (Green)
- Background : #ffffff (White)

### Midnight Blue Mode
- Primary : #42a5f5 (Light Blue)
- Danger : #ef5350 (Light Red)
- Success : #66bb6a (Light Green)
- Background : #0d1b2a (Midnight Blue)


## Architecture Patterns

### Component Architecture
- **Presentational Components**: Focus on UI rendering
- **Container Pattern**: `useTodos` hook manages all logic
- **Props Drilling**: Explicit data flow for clarity

### Testing Patterns
- **Page Object Model**: Encapsulates page interactions
- **DRY Principles**: Reusable test utilities
- **Isolation**: Each test is independent
- **Setup/Teardown**: Clean state management

### State Management
- **React Hooks**: `useState`, `useCallback`, `useEffect`
- **Custom Hook**: `useTodos` for business logic
- **localStorage**: Automatic persistence


## Responsive Design

The application adapts to all screen sizes:
- Mobile (< 600px)
- Tablet (600px - 1024px)
- Desktop (> 1024px)


## ⌨Keyboard Shortcuts

- **Enter** (in edit mode) : Save the modification
- **Escape** (in edit mode) : Cancel the modification


## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Coding Standards
- Use TypeScript for type safety
- Follow Clean Code principles
- Write tests for new features
- Comment complex logic
- Use meaningful variable names


## License

This project is open source and available under the MIT License.


## Author

Created by Quentin R


## Acknowledgments

- Built as a learning project for test automation
- Designed for practicing Selenium, Cypress, and Playwright
- Inspired by modern todo applications


## Learning Resources

This project demonstrates:
- ✅ React + TypeScript development
- ✅ Clean Code architecture
- ✅ Test automation with Selenium
- ✅ Page Object Model pattern
- ✅ CI/CD preparation
- ✅ Professional Git workflow

---

**Enjoy managing your tasks!**
