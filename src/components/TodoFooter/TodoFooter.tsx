import { useContext } from 'react';
import { TodoContext } from '../../context/TodoContext';
import classNames from 'classnames';
import { Filter } from '../../types/filter';

export const TodoFooter = () => {
  const context = useContext(TodoContext);

  return (
    <>
      {/* Hide the footer if there are no todos */}
      <footer className="todoapp__footer" data-cy="Footer">
        <span className="todo-count" data-cy="TodosCounter">
          {`${context?.countActive} ${context?.countActive === 1 ? 'item' : 'items'} left`}
        </span>

        {/* Active link should have the 'selected' class */}
        <nav className="filter" data-cy="Filter">
          <a
            href="#/"
            className={classNames('filter__link', {
              selected: context?.filter === Filter.All,
            })}
            data-cy="FilterLinkAll"
            onClick={() => context?.setFilter(Filter.All)}
          >
            All
          </a>

          <a
            href="#/active"
            className={classNames('filter__link', {
              selected: context?.filter === Filter.Active,
            })}
            data-cy="FilterLinkActive"
            onClick={() => context?.setFilter(Filter.Active)}
          >
            Active
          </a>

          <a
            href="#/completed"
            className={classNames('filter__link', {
              selected: context?.filter === Filter.Completed,
            })}
            data-cy="FilterLinkCompleted"
            onClick={() => context?.setFilter(Filter.Completed)}
          >
            Completed
          </a>
        </nav>

        {/* this button should be disabled if there are no completed todos */}
        <button
          type="button"
          className="todoapp__clear-completed"
          data-cy="ClearCompletedButton"
          onClick={() => context?.clearCompleted()}
          disabled={context?.someActive}
        >
          Clear completed
        </button>
      </footer>
    </>
  );
};
