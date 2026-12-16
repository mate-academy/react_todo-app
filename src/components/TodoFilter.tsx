import classNames from 'classnames';
import { Filter } from '../types/Filters';

type Props = {
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
};

const filterOptions: {
  value: Filter;
  label: string;
  href: string;
}[] = [
  { value: 'all', label: 'All', href: '#/' },
  { value: 'active', label: 'Active', href: '#/active' },
  { value: 'completed', label: 'Completed', href: '#/completed' },
];

export const TodoFilter = ({ filter, onFilterChange }: Props) => {
  return (
    <nav className="filter" data-cy="Filter">
      {filterOptions.map(option => {
        return (
          <a
            key={option.value}
            href={option.href}
            className={classNames('filter__link', {
              selected: filter === option.value,
            })}
            data-cy={`FilterLink${option.label}`}
            onClick={() => onFilterChange(option.value)}
          >
            {option.label}
          </a>
        );
      })}
    </nav>
  );
};
