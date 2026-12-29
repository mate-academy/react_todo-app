import { useContext } from 'react';
import { TodoAppContext } from '../../context/TodosContext';
import classNames from 'classnames';
import { FILTERS } from '../../constants/Filters';

export const Filter = () => {
  const { currentFilter, setCurrentFilter } = useContext(TodoAppContext);

  return (
    <nav className="filter" data-cy="Filter">
      {FILTERS.map(({ value, href, label, dataCy }) => (
        <a
          key={value}
          href={href}
          className={classNames('filter__link', {
            selected: currentFilter === value,
          })}
          data-cy={dataCy}
          onClick={() => setCurrentFilter(value)}
        >
          {label}
        </a>
      ))}
    </nav>
  );
};
