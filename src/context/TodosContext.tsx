import { createContext, useState } from 'react';
import { Todo } from '../types/Todo';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { StatusFilter } from '../types/StatusFilter';

type TodosContextType = {
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
  currentFilter: StatusFilter;
  setCurrentFilter: (newValue: StatusFilter) => void;
};

export const TodoAppContext = createContext<TodosContextType>({
  todos: [],
  setTodos: () => {},
  currentFilter: StatusFilter.All,
  setCurrentFilter: () => {},
});

type Props = {
  children: React.ReactNode;
};

export const TodoAppProvider: React.FC<Props> = ({ children }) => {
  const [todos, setTodos] = useLocalStorage();
  const [currentFilter, setCurrentFilter] = useState(StatusFilter.All);

  return (
    <TodoAppContext.Provider
      value={{ todos, setTodos, currentFilter, setCurrentFilter }}
    >
      {children}
    </TodoAppContext.Provider>
  );
};
