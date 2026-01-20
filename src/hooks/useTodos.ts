/** Custom hook for managing todo state and operations */

import { useState, useEffect, useCallback } from 'react';
import type { Todo, FilterType } from '../types/todo.types';
import { loadTodos, saveTodos } from '../utils/storage';


export const useTodos = () => {
  // Implementation here
    const [todos, setTodos] = useState<Todo[]>(() => loadTodos());
    const [filter, setFilter] = useState<FilterType>('all');

    // Persist todos to localStorage whenever they change
    useEffect(() => {
        saveTodos(todos);
    }, [todos]);

    const addTodo = useCallback((text: string) => {
        console.log('🔵 addTodo appelé avec:', text);
        const trimmedText = text.trim();
        console.log('🔵 trimmedText:', trimmedText);
        if (!trimmedText) { 
            console.log('🔴 Texte vide, abandon');
            return;
        }

        const newTodo: Todo = {
            id: crypto.randomUUID(),
            text: trimmedText,
            completed: false,
            createdAt: Date.now(),
        };
        console.log('🟢 Nouveau todo créé:', newTodo);

        setTodos(prevTodos => { 
            const newTodos = [newTodo, ...prevTodos];
            console.log('🟢 Todos mis à jour:', newTodos);
            return newTodos;
        });
    }, []);

    const deleteTodo = useCallback((id: string) => {
        setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
    }, []);

    const toggleTodo = useCallback((id: string) => {
        setTodos((prevTodos) =>
            prevTodos.map((todo) =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        );
    }, []);

    const editTodo = useCallback((id: string, newText: string) => {
        const trimmedText = newText.trim();
        if (!trimmedText) {
            return;
        }

        setTodos((prevTodos) =>
            prevTodos.map((todo) =>
                todo.id === id ? { ...todo, text: trimmedText } : todo
            )
        );
    }, [deleteTodo]);

    const clearCompleted = useCallback(() => {
        setTodos((prevTodos) => prevTodos.filter((todo) => !todo.completed));
    }, []);

    // Filtered todos based on current filter
    const filteredTodos = todos.filter((todo) => {
        if (filter === 'active') return !todo.completed;
        if (filter === 'completed') return todo.completed;
        return true;
    });

    const totalCount = todos.length;
    const activeCount = todos.filter((todo) => !todo.completed).length;
    const completedCount = todos.filter((todo) => todo.completed).length;

    return {
        todos: filteredTodos,
        allTodos: todos,
        addTodo,
        deleteTodo,
        toggleTodo,
        editTodo,
        clearCompleted,
        filter,
        setFilter,
        totalCount,
        activeCount,
        completedCount
    };
};