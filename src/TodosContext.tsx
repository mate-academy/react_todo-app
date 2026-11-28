import React, {
  ReactNode,
  useState,
  useRef,
  useEffect,
  createContext,
} from 'react';

type TodosContextType = {
  todos: Todo[];
  setTodos: (newTodo: Todo[]) => void;
  filter: Filter;
  setFilter: (filter: Filter) => void;
  editTodo: string;
  setEditTodo: (todo: string) => void;
  editTodoId: number | null;
  setEditTodoId: (id: number | null) => void;
  newTodoField: React.RefObject<HTMLInputElement>;
};

export type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

type Filter = 'all' | 'active' | 'completed';

export const TodosContext = createContext<TodosContextType | null>(null);

export const TodosProvider = ({ children }: { children: ReactNode }) => {
  const [todos, setTodos] = useState<Todo[]>(
    JSON.parse(localStorage.getItem('todos') || '[]'),
  );
  const [filter, setFilter] = useState<Filter>('all');
  const [editTodo, setEditTodo] = useState('');
  const [editTodoId, setEditTodoId] = useState<number | null>(null);
  const newTodoField = useRef<HTMLInputElement>(null);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  return (
    <TodosContext.Provider
      value={{
        todos,
        setTodos,
        filter,
        setFilter,
        editTodo,
        setEditTodo,
        editTodoId,
        setEditTodoId,
        newTodoField,
      }}
    >
      {children}
    </TodosContext.Provider>
  );
};
