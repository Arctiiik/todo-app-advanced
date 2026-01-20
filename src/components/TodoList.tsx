/** List container component that renders all todo items */

import type { TodoListProps } from '../types/todo.types';
import { TodoItem } from './TodoItem';

export const TodoList = ({ todos, onToggle, onDelete, onEdit }: TodoListProps) => {
    if (todos.length === 0) {
        return (
            <div className="empty-state">
                <p>No todos to display yet. Add one above!</p>
            </div>
        );
    }

    return (
        <ul className="todo-list">
            {todos.map((todo) => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={onToggle}
                    onDelete={onDelete}
                    onEdit={onEdit}
                />
            ))}
        </ul>
    );
}
