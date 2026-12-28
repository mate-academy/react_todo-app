import { useContext } from 'react';
import { TodoAppContext } from '../../context/TodosContext';
import classNames from 'classnames';
import { StatusFilter } from '../../types/StatusFilter';

export const Filter = () => {
  const { currentFilter, setCurrentFilter } = useContext(TodoAppContext);

  return (
    <nav className="filter" data-cy="Filter">
      <a
        href="#/"
        className={classNames('filter__link', {
          selected: currentFilter === StatusFilter.All,
        })}
        data-cy="FilterLinkAll"
        onClick={() => setCurrentFilter(StatusFilter.All)}
      >
        All
      </a>

      <a
        href="#/active"
        className={classNames('filter__link', {
          selected: currentFilter === StatusFilter.Active,
        })}
        data-cy="FilterLinkActive"
        onClick={() => setCurrentFilter(StatusFilter.Active)}
      >
        Active
      </a>

      <a
        href="#/completed"
        className={classNames('filter__link', {
          selected: currentFilter === StatusFilter.Completed,
        })}
        data-cy="FilterLinkCompleted"
        onClick={() => setCurrentFilter(StatusFilter.Completed)}
      >
        Completed
      </a>
    </nav>
  );
};
