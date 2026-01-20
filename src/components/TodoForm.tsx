/** Form component for adding new todos */

import { useState } from 'react';
import type { FormEvent } from 'react';
import type { TodoFormProps } from '../types/todo.types';

export const TodoForm: React.FC<TodoFormProps> = ({ onAdd }) => {
    const [text, setText] = useState('');
    
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (text.trim()) {
            onAdd(text.trim());
            setText('');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="todo-form">
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="What needs to be done?"
                className="todo-input"
                autoFocus
            />
            <button type="submit" className="todo-submit-button">
                Add
            </button>
        </form>
    );
};