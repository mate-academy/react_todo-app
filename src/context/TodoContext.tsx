import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Todo } from "../types/Todo";

interface TodosContextValue {
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
  filterTodo: 'all' | 'active' | 'completed';
  setFilterTodo: (filter: 'all' | 'active' | 'completed') => void;
  inputRef: React.RefObject<HTMLInputElement>;
}
type FilterStatus = 'all' | 'active' | 'completed';
type Props = {
  children: React.ReactNode
}

export const TodoContext = createContext<TodosContextValue | null>(null);

export const TodosProvider: React.FC<Props> = ({
  children
}) => {
  const [todos, setTodos] = useState<Todo[]>(() => {
    try {
      const saved = localStorage.getItem('todos');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [filterTodo, setFilterTodo] = useState<FilterStatus>('all');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!todos.length) {
      return;
    }
  
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  return (
    <TodoContext.Provider value={{
      todos,
      setTodos,
      filterTodo,
      setFilterTodo,
      inputRef
    }}>
      {children}
    </TodoContext.Provider>
  );
};

export const useTodos = () => {
  const ctx = useContext(TodoContext);
  if (!ctx) {
    throw new Error('useTodos must be used within TodosProvider');
  }
  return ctx;
};
