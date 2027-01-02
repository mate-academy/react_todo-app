import React from 'react';
import { useTodos } from '../context/TodoContext';


export const TodoFooter: React.FC = () => {
  const { todos, setTodos, filterTodo, setFilterTodo, inputRef } = useTodos();

  const handleClearCompleted = () => {
    setTodos(prev =>
      prev.filter(todo => !todo.completed),
    );

    inputRef.current?.focus();
  };

  const activeCount = todos.filter(todo => !todo.completed).length;
  const hasCompletedTodos = todos.some(todo => todo.completed);

  return (
    <footer className="todoapp__footer" data-cy="Footer">
      <span className="todo-count" data-cy="TodosCounter">
        {activeCount} items left
      </span>

      <nav className="filter" data-cy="Filter">
        <a
          href="#/"
          className={
            filterTodo === 'all' ? 'filter__link selected' : 'filter__link'
          }
          data-cy="FilterLinkAll"
          onClick={event => {
            event.preventDefault();
            setFilterTodo('all');
          }}
        >
          All
        </a>

        <a
          href="#/active"
          className={
            filterTodo === 'active' ? 'filter__link selected' : 'filter__link'
          }
          data-cy="FilterLinkActive"
          onClick={event => {
            event.preventDefault();
            setFilterTodo('active');
          }}
        >
          Active
        </a>

        <a
          href="#/completed"
          className={
            filterTodo === 'completed'
              ? 'filter__link selected'
              : 'filter__link'
          }
          data-cy="FilterLinkCompleted"
          onClick={event => {
            event.preventDefault();
            setFilterTodo('completed');
          }}
        >
          Completed
        </a>
      </nav>

      <button
        type="button"
        className="todoapp__clear-completed"
        data-cy="ClearCompletedButton"
        disabled={!hasCompletedTodos}
        onClick={handleClearCompleted}
      >
        Clear completed
      </button>
    </footer>
  );
};
