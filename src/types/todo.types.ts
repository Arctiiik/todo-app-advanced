/**
 * Type definitions for the Todo application
 */

/**
 * Represents a single todo item with metadata
 */
export interface Todo {
    id: string;
    text: string;
    completed: boolean;
    createdAt: number;  // Timestamp for sorting
}

/**
 * Available filter options for displaying todos
 */
export type FilterType = 'all' | 'active' | 'completed';

/**
 * Props for the TodoItem component
 */
export interface TodoItemProps {
    todo: Todo;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
    onEdit: (id: string, newText: string) => void;
}

/**
 * Props for the TodoList component
 */
export interface TodoListProps {
    todos: Todo[];
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
    onEdit: (id: string, newText: string) => void;
}

/**
 * Props for the TodoForm component
 */
export interface TodoFormProps {
    onAdd: (text: string) => void;
}

/**
 * Props for the TodoFilters component
 */
export interface TodoFiltersProps {
    currentFilter: FilterType;
    onFilterChange: (filter: FilterType) => void;
    totalCount: number;
    activeCount: number;
    completedCount: number;
    onClearCompleted: () => void;
}