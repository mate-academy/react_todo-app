import React from 'react';
import classNames from 'classnames';
import { FILTERS, FilterType } from '../types/filter';
import { useTodos } from '../context/TodosContext';

const FILTER_ITEMS: {
  value: FilterType;
  label: string;
  href: string;
  testId: string;
}[] = [
  {
    value: FILTERS.all,
    label: 'All',
    href: '#/',
    testId: 'FilterLinkAll',
  },
  {
    value: FILTERS.active,
    label: 'Active',
    href: '#/active',
    testId: 'FilterLinkActive',
  },
  {
    value: FILTERS.completed,
    label: 'Completed',
    href: '#/completed',
    testId: 'FilterLinkCompleted',
  },
];

export const Filter: React.FC = () => {
  const { filter, setFilter } = useTodos();

  const handleSelectFilter = (
    event: React.MouseEvent<HTMLAnchorElement>,
    nextFilter: FilterType,
  ) => {
    event.preventDefault();
    setFilter(nextFilter);
  };

  return (
    <nav className="filter" data-cy="Filter">
      {FILTER_ITEMS.map(({ value, label, href, testId }) => (
        <a
          key={value}
          href={href}
          data-cy={testId}
          className={classNames('filter__link', {
            selected: filter === value,
          })}
          onClick={event => handleSelectFilter(event, value)}
        >
          {label}
        </a>
      ))}
    </nav>
  );
};
