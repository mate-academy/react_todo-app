import { createContext, useReducer, useContext, useEffect } from 'react';
import { Todo } from '../types/Todo';
import { Action, todosReducer } from '../reducers/todosReducer';

export const TodosContext = createContext<Todo[]>([]);
export const TodosDispatchContext = createContext<React.Dispatch<Action>>(
  () => {},
);

const loadTodos = (): Todo[] => {
  try {
    const savedTodos = localStorage.getItem('todos');

    return savedTodos ? JSON.parse(savedTodos) : [];
  } catch {
    return [];
  }
};

export const TodosProvider = ({ children }: { children: React.ReactNode }) => {
  const [todos, dispatch] = useReducer(todosReducer, [], loadTodos);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  return (
    <TodosDispatchContext.Provider value={dispatch}>
      <TodosContext.Provider value={todos}>{children}</TodosContext.Provider>
    </TodosDispatchContext.Provider>
  );
};

export const useTodos = () => useContext(TodosContext);
export const useTodosDispatch = () => useContext(TodosDispatchContext);
