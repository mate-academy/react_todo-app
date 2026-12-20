import React, { createContext, useLayoutEffect, useRef, useState } from 'react';
import { Todo } from '../types/Todo';
import { Status } from '../types/Status';

type TodosContextType = {
  todos: Todo[];
  filter: Status;
  setFilter: (status: Status) => void;
  newTodoFieldRef: React.RefObject<HTMLInputElement>;
  addTodo: (title: string) => void;
  deleteTodo: (id: number) => void;
  toggleTodo: (id: number) => void;
  editTodo: (id: number, title: string) => void;
  clearCompleted: () => void;
  toggleAll: () => void;
};

export const TodosContext = createContext<TodosContextType>({
  todos: [],
  filter: Status.All,
  setFilter: () => {},
  newTodoFieldRef: { current: null },
  addTodo: () => {},
  deleteTodo: () => {},
  toggleTodo: () => {},
  editTodo: () => {},
  clearCompleted: () => {},
  toggleAll: () => {},
});

export const TodosProvider = ({ children }: { children: React.ReactNode }) => {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const savedTodos = localStorage.getItem('todos');

    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  const [filter, setFilter] = useState<Status>(Status.All);

  useLayoutEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const newTodoFieldRef = useRef<HTMLInputElement>(null);

  const addTodo = (title: string) => {
    const newTodo: Todo = {
      id: +new Date(),
      title,
      completed: false,
    };

    setTodos(currentTodos => [...currentTodos, newTodo]);
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => id !== todo.id));
    newTodoFieldRef.current?.focus();
  };

  const toggleTodo = (id: number) => {
    setTodos(currentTodos =>
      currentTodos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const editTodo = (id: number, title: string) => {
    setTodos(currentTodos =>
      currentTodos.map(todo => (todo.id === id ? { ...todo, title } : todo)),
    );
  };

  const clearCompleted = () => {
    setTodos(currentTodos => currentTodos.filter(todo => !todo.completed));
    newTodoFieldRef.current?.focus();
  };

  const toggleAll = () => {
    setTodos(currentTodos => {
      const allCompleted = currentTodos.every(todo => todo.completed);

      return currentTodos.map(todo => ({ ...todo, completed: !allCompleted }));
    });
  };

  return (
    <TodosContext.Provider
      value={{
        todos,
        filter,
        setFilter,
        newTodoFieldRef,
        addTodo,
        deleteTodo,
        toggleTodo,
        editTodo,
        clearCompleted,
        toggleAll,
      }}
    >
      {children}
    </TodosContext.Provider>
  );
};
