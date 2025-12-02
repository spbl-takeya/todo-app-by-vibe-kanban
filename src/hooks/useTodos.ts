'use client';

import { useState, useCallback } from 'react';
import { Todo, CreateTodoInput, UpdateTodoInput } from '@/types/todo';

function generateId(): string {
  return crypto.randomUUID();
}

export function useTodos(initialTodos: Todo[] = []) {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);

  const addTodo = useCallback((input: CreateTodoInput): Todo => {
    const now = new Date();
    const newTodo: Todo = {
      id: generateId(),
      title: input.title,
      description: input.description,
      status: 'pending',
      createdAt: now,
      updatedAt: now,
    };
    setTodos((prev) => [...prev, newTodo]);
    return newTodo;
  }, []);

  const updateTodo = useCallback((id: string, input: UpdateTodoInput): Todo | null => {
    let updatedTodo: Todo | null = null;
    setTodos((prev) =>
      prev.map((todo) => {
        if (todo.id === id) {
          updatedTodo = {
            ...todo,
            ...input,
            updatedAt: new Date(),
          };
          return updatedTodo;
        }
        return todo;
      })
    );
    return updatedTodo;
  }, []);

  const deleteTodo = useCallback((id: string): boolean => {
    let deleted = false;
    setTodos((prev) => {
      const filtered = prev.filter((todo) => todo.id !== id);
      deleted = filtered.length < prev.length;
      return filtered;
    });
    return deleted;
  }, []);

  const toggleComplete = useCallback((id: string): Todo | null => {
    let updatedTodo: Todo | null = null;
    setTodos((prev) =>
      prev.map((todo) => {
        if (todo.id === id) {
          updatedTodo = {
            ...todo,
            status: todo.status === 'completed' ? 'pending' : 'completed',
            updatedAt: new Date(),
          };
          return updatedTodo;
        }
        return todo;
      })
    );
    return updatedTodo;
  }, []);

  const getTodoById = useCallback((id: string): Todo | undefined => {
    return todos.find((todo) => todo.id === id);
  }, [todos]);

  return {
    todos,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleComplete,
    getTodoById,
  };
}
