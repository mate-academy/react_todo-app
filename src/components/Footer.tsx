import { useContext } from 'react';
import classNames from 'classnames';

import { TasksContext } from '../context/TasksContext';
import { FilterContext } from '../context/FilterContext';

import { Status } from '../types/Status';

const SELECT_FILTER_TYPE: Status[] = ['all', 'active', 'completed'];

export const Footer = () => {
  const { tasks, setTasks } = useContext(TasksContext);
  const { selectedFilter, setSelectedFilter } = useContext(FilterContext);

  const isDisable = !tasks.some(task => task.completed);
  const onComplated = tasks.filter(task => !task.completed);

  return (
    <footer className="todoapp__footer" data-cy="Footer">
      <span className="todo-count" data-cy="TodosCounter">
        {onComplated.length} items left
      </span>

      <nav className="filter" data-cy="Filter">
        {SELECT_FILTER_TYPE.map(link => (
          <a
            key={link}
            href={`#/${link}`}
            className={classNames('filter__link', {
              selected: selectedFilter === link,
            })}
            onClick={() => setSelectedFilter(link)}
            data-cy={`FilterLink${link[0].toUpperCase() + link.slice(1)}`}
          >
            {link[0].toUpperCase() + link.slice(1)}
          </a>
        ))}
      </nav>

      <button
        type="button"
        className="todoapp__clear-completed"
        data-cy="ClearCompletedButton"
        disabled={isDisable}
        onClick={() => setTasks(onComplated)}
      >
        Clear completed
      </button>
    </footer>
  );
};
