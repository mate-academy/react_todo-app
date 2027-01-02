import React from 'react';
import { TodoHeader } from './components/TodoHeader';
import { TodoFooter } from './components/TodoFooter';
import { TodoList } from './components/TodoList';
import { TodosProvider } from './context/TodoContext';

export const App: React.FC = () => {


  return (
    <TodosProvider>
      <div className="todoapp">
        <h1 className="todoapp__title">todos</h1>
        <div className="todoapp__content">
          <TodoHeader
          />

          <TodoList
          />

          <TodoFooter
          />
        </div>
      </div>
    </TodosProvider>
  );
};
