/** A single todo item in the list with Edit and Delete functionality */

import React, { useState, useRef, useEffect } from 'react';
import type { KeyboardEvent } from 'react';
import type { TodoItemProps } from '../types/todo.types';

export const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete, onEdit }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todo.text);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus();
            inputRef.current.select();
        }
    }, [isEditing]);

    const handleEditSubmit = () => {
        setIsEditing(true);
        setEditText(todo.text);
    };

    const handleSave = () => {
        const trimmedText = editText.trim();
        if (!trimmedText) {
            setEditText(todo.text);
            setIsEditing(false);
            return;
        }

        onEdit(todo.id, trimmedText);
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditText(todo.text);
        setIsEditing(false);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSave();
        } else if (e.key === 'Escape') {
            handleCancel();
        }
    };

    if (isEditing) {
        return (
            <li className="todo-item editing">
                <input
                    ref={inputRef}
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onKeyDown={handleKeyDown}
                    onBlur={handleSave}
                    className="todo-edit-input"
                />
            </li>
        );
    }

    return (
        <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <div className="todo-content">
                <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => onToggle(todo.id)}
                    className="todo-checkbox"
                />

                <label
                    onDoubleClick={handleEditSubmit}
                    className="todo-text"
                >
                    {todo.text}
                </label>
                <button
                    onClick={() => onDelete(todo.id)}
                    className="todo-delete-button"
                    aria-label="Delete todo"
                >
                    Delete
                </button>
            </div>
        </li>
    );
};


