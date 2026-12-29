import { useState, useEffect } from 'react';
import { Todo } from '../types/Todo';

export function useLocalStorage() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const savedTodos = localStorage.getItem('todos');

    return savedTodos === null ? [] : JSON.parse(savedTodos);
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  return [todos, setTodos] as const;
}
