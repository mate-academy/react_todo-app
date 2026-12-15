import React, { createContext, useContext, useEffect, useState } from 'react';
import { Todo } from '../types/todo';
import { FILTERS, FilterType } from '../types/filter';

const STORAGE_KEY = 'todos';

interface TodosContextValue {
  todos: Todo[];
  filter: FilterType;
  deletionCount: number;
  setFilter: (filter: FilterType) => void;
  addTodo: (title: string) => void;
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
  updateTodoTitle: (id: number, title: string) => void;
  toggleAllTodos: () => void;
  clearCompletedTodos: () => void;
}

const TodosContext = createContext<TodosContextValue | null>(null);

interface TodosContextProviderProps {
  children: React.ReactNode;
}

const getInitialTodos = (): Todo[] => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return [];
    }

    const parsed: unknown = JSON.parse(saved);

    return Array.isArray(parsed) ? (parsed as Todo[]) : [];
  } catch {
    return [];
  }
};

export const TodosContextProvider: React.FC<TodosContextProviderProps> = ({
  children,
}) => {
  const [todos, setTodos] = useState<Todo[]>(getInitialTodos);
  const [filter, setFilter] = useState<FilterType>(FILTERS.all);
  const [deletionCount, setDeletionCount] = useState(0);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const addTodo = (title: string) => {
    const trimmed = title.trim();

    if (!trimmed) {
      return;
    }

    const newTodo: Todo = {
      id: +new Date(),
      title: trimmed,
      completed: false,
    };

    setTodos(prev => [...prev, newTodo]);
  };

  const toggleTodo = (id: number) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
    setDeletionCount(prev => prev + 1);
  };

  const updateTodoTitle = (id: number, title: string) => {
    const trimmed = title.trim();

    if (!trimmed) {
      deleteTodo(id);

      return;
    }

    setTodos(prev =>
      prev.map(todo => (todo.id === id ? { ...todo, title: trimmed } : todo)),
    );
  };

  const toggleAllTodos = () => {
    const areAllCompleted =
      todos.length > 0 && todos.every(todo => todo.completed);

    setTodos(prev =>
      prev.map(todo => ({ ...todo, completed: !areAllCompleted })),
    );
  };

  const clearCompletedTodos = () => {
    setTodos(prev => prev.filter(todo => !todo.completed));
    setDeletionCount(prev => prev + 1);
  };

  const value: TodosContextValue = {
    todos,
    filter,
    deletionCount,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodoTitle,
    toggleAllTodos,
    clearCompletedTodos,
  };

  return (
    <TodosContext.Provider value={value}>{children}</TodosContext.Provider>
  );
};

export const useTodos = (): TodosContextValue => {
  const context = useContext(TodosContext);

  if (!context) {
    throw new Error('useTodos must be used within a TodosContextProvider');
  }

  return context;
};
