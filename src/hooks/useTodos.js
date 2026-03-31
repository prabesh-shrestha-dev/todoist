import { useState, useEffect } from 'react';
import { v4 } from 'uuid';

export function useTodos(key = 'todos') {
  const [todos, setTodos] = useState(() => {
    // lazy initial state
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos || []));
  }, [key, todos]);

  // optional : helper functions inside hook
  const addTodo = (task) => {
    const newTodo = {
      id: v4(),
      task
    };

    setTodos([...todos, newTodo]);
  };

  const deleteTodo = (todoId) => {
    setTodos(todos.filter(todo => todo.id !== todoId));
  };

  const clearTodos = () => {
    setTodos([]);
  }

  return { todos, setTodos, addTodo, deleteTodo, clearTodos };
}