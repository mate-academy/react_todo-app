import { TodoHeader } from './components/TodoHeader';
import { TodoList } from './components/TodoList';
import { TodoFooter } from './components/TodoFooter/TodoFooter';
import { useContext } from 'react';
import { TodoContext } from './context/TodoContext';

export const App: React.FC = () => {
  const context = useContext(TodoContext);

  return (
    <div className="todoapp">
      <h1 className="todoapp__title">todos</h1>

      <div className="todoapp__content">
        <TodoHeader />

        {Boolean(context?.todos.length) && (
          <>
            <TodoList />
            <TodoFooter />
          </>
        )}
      </div>
    </div>
  );
};
