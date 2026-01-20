# 📋 Todo App Advanced

A modern and elegant task management application built with React, TypeScript, and Vite. The app features a light theme and a midnight blue dark theme with a clean and intuitive user interface.

## ✨ Features

- ✅ **Add Tasks** - Easily create new tasks with an intuitive form
- ✏️ **Edit Tasks** - Double-click a task to edit it inline
- 🗑️ **Delete Tasks** - Remove unnecessary tasks with one click
- ✔️ **Mark as Completed** - Check off completed tasks
- 🔍 **Filter Tasks** - Display all, only active, or only completed tasks
- 🧹 **Clear Completed** - Remove all completed tasks in one action
- 🌓 **Dark Mode** - Midnight blue theme for visual comfort
- 💾 **Local Persistence** - Tasks and preferences are automatically saved

## 🎨 Design

- **Cohesive Color Palette** : Primary blue with red accents for destructive actions
- **Light Mode** : White background and dark text for daytime
- **Midnight Blue Mode** : Midnight blue background (#0d1b2a) for nighttime
- **Smooth Animations** : Smooth transitions and pleasant visual effects
- **Responsive Design** : Works perfectly on mobile and desktop

## 🚀 Installation

### Requirements
- Node.js 18+ 
- npm or yarn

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

## 📦 Available Scripts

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

## 🏗️ Project Structure

```
src/
├── components/
│   ├── TodoForm.tsx        # Task addition form
│   ├── TodoItem.tsx        # Single task component
│   ├── TodoList.tsx        # Tasks list
│   └── TodoFilters.tsx     # Filters and sorting bar
├── hooks/
│   └── useTodos.ts         # Custom hook for task management
├── types/
│   └── todo.types.ts       # TypeScript definitions
├── utils/
│   └── storage.ts          # Local storage utilities
├── App.tsx                 # Main component
├── App.css                 # Global styles
└── main.tsx                # Entry point
```

## 💾 Local Storage

The application uses `localStorage` to persist:
- ✅ Complete task list
- 🌓 Theme preference (light/dark)

## 🎯 Usage

1. **Add a Task** : Type your task and click "Add"
2. **Edit a Task** : Double-click the task text
3. **Complete a Task** : Check the checkbox on the left
4. **Delete a Task** : Click the red "Delete" button
5. **Change Theme** : Click "☀️ Light Mode" or "🌙 Dark Mode" button
6. **Filter** : Use the filter buttons at the bottom to display "All", "Active", or "Completed"

## 🛠️ Technologies

- **React 19** - UI Framework
- **TypeScript** - Static typing
- **Vite** - Build tool and development server
- **CSS3** - Styles with CSS variables
- **ESLint** - Code linting

## 📊 Statistics

The app displays in real-time:
- Total number of tasks
- Number of active tasks
- Number of completed tasks

## 🎨 Color Palette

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

## 📱 Responsive Design

The application adapts to all screen sizes:
- 📱 Mobile (< 600px)
- 💻 Tablet (600px - 1024px)
- 🖥️ Desktop (> 1024px)

## ⌨️ Keyboard Shortcuts

- **Enter** (in edit mode) : Save the modification
- **Escape** (in edit mode) : Cancel the modification

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or pull request.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created by Quentin R

---

**Enjoy managing your tasks! 🚀**
