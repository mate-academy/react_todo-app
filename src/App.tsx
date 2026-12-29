/* eslint-disable jsx-a11y/control-has-associated-label */
import React, { useContext } from 'react';
import { Filter } from './components/Filter/Filter';
import { NewTodo } from './components/NewTodo/NewTodo';
import { TodoList } from './components/TodoList/TodoList';
import { TodoAppContext } from './context/TodosContext';
import classNames from 'classnames';

export const App: React.FC = () => {
  const { todos, setTodos } = useContext(TodoAppContext);

  const activeTodosCount = todos.filter(todo => !todo.completed).length;
  const completedTodosCount = todos.length - activeTodosCount;

  return (
    <div className="todoapp">
      <h1 className="todoapp__title">todos</h1>

      <div className="todoapp__content">
        <header className="todoapp__header">
          {/* this button should have `active` class only if all todos are completed */}
          {todos.length > 0 && (
            <button
              type="button"
              className={classNames('todoapp__toggle-all', {
                active: todos.length === completedTodosCount,
              })}
              data-cy="ToggleAllButton"
              onClick={() =>
                setTodos(prevTodos => {
                  const completedStatus = !prevTodos.every(
                    todo => todo.completed,
                  );

                  return prevTodos.map(prevTodo => ({
                    ...prevTodo,
                    completed: completedStatus,
                  }));
                })
              }
            />
          )}

          <NewTodo />
        </header>

        {todos.length > 0 && (
          <>
            <TodoList />

            <footer className="todoapp__footer" data-cy="Footer">
              <span className="todo-count" data-cy="TodosCounter">
                {activeTodosCount} items left
              </span>

              <Filter />

              <button
                type="button"
                className="todoapp__clear-completed"
                data-cy="ClearCompletedButton"
                disabled={completedTodosCount === 0}
                onClick={() =>
                  setTodos(prevTodos =>
                    prevTodos.filter(prevTodo => !prevTodo.completed),
                  )
                }
              >
                Clear completed
              </button>
            </footer>
          </>
        )}
      </div>
    </div>
  );
};
