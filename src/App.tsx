/* eslint-disable jsx-a11y/control-has-associated-label */
import React from 'react';
import { TodosContextProvider, useTodos } from './context/TodosContext';
import { NewTodo } from './components/NewTodo';
import classNames from 'classnames';
import { TodoList } from './components/TodoList';
import { TodoFooter } from './components/TodoFooter';

export const TodoAppContent: React.FC = () => {
  const { todos, toggleAllTodos } = useTodos();

  const isAllCompleted =
    todos.length > 0 && todos.every(todo => todo.completed);

  return (
    <div className="todoapp">
      <h1 className="todoapp__title">todos</h1>

      {todos.length === 0 ? (
        <header className="todoapp__header">
          <NewTodo />
        </header>
      ) : (
        <div className="todoapp__content">
          <header className="todoapp__header">
            <button
              type="button"
              data-cy="ToggleAllButton"
              className={classNames('todoapp__toggle-all', {
                active: isAllCompleted,
              })}
              onClick={toggleAllTodos}
            />

            <NewTodo />
          </header>

          <TodoList />

          <TodoFooter />
        </div>
      )}
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <TodosContextProvider>
      <TodoAppContent />
    </TodosContextProvider>
  );
};
