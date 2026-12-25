import { createContext, ReactNode, useEffect, useRef, useState } from 'react';
import { Todo } from '../types/todo';
import { Filter } from '../types/filter';

interface TodoContextType {
  todos: Todo[];
  addTodo: (title: string) => void;
  filter: Filter;
  setFilter: React.Dispatch<React.SetStateAction<Filter>>;
  toggleTodo: (id: number) => void;
  toggleAll: () => void;
  countActive: number;
  clearCompleted: () => void;
  removeTodo: (id: number) => void;
  someActive: boolean;
  updateTodo: (id: number, title: string) => void;
  newTodoFieldRef: React.RefObject<HTMLInputElement>;
}

export const TodoContext = createContext<TodoContextType | null>(null);

export function TodoProvider({ children }: { children: ReactNode }) {
  const resultTodos = localStorage.getItem('todos');
  const [todos, setTodos] = useState<Todo[]>(() => {
    if (resultTodos) {
      return JSON.parse(resultTodos);
    } else {
      return [];
    }
  });

  const newTodoFieldRef = useRef<HTMLInputElement>(null);

  const [filter, setFilter] = useState<Filter>(Filter.All);

  const countActive = todos.filter(todo => !todo.completed).length;

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (title: string) => {
    setTodos([
      ...todos,
      {
        id: +new Date(),
        title,
        completed: false,
      },
    ]);
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map(todo => {
        if (todo.id === id) {
          return { ...todo, completed: !todo.completed };
        }

        return todo;
      }),
    );
  };

  const someActive = !todos.some(todo => todo.completed);

  const toggleAll = () => {
    const hasActive = todos.some(todo => !todo.completed);

    setTodos(
      todos.map(todo => ({
        ...todo,
        completed: hasActive,
      })),
    );
  };

  const removeTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
    newTodoFieldRef.current?.focus();
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
    newTodoFieldRef.current?.focus();
  };

  const updateTodo = (id: number, title: string) => {
    setTodos(
      todos.map(todo => {
        if (id === todo.id) {
          return {
            id: todo.id,
            title,
            completed: todo.completed,
          };
        } else {
          return todo;
        }
      }),
    );
  };

  return (
    <TodoContext.Provider
      value={{
        todos,
        addTodo,
        filter,
        setFilter,
        toggleTodo,
        toggleAll,
        countActive,
        clearCompleted,
        removeTodo,
        someActive,
        updateTodo,
        newTodoFieldRef,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}
