import { StatusFilter } from '../types/StatusFilter';

export const FILTERS = [
  {
    value: StatusFilter.All,
    href: '#/',
    label: 'All',
    dataCy: 'FilterLinkAll',
  },
  {
    value: StatusFilter.Active,
    href: '#/active',
    label: 'Active',
    dataCy: 'FilterLinkActive',
  },
  {
    value: StatusFilter.Completed,
    href: '#/completed',
    label: 'Completed',
    dataCy: 'FilterLinkCompleted',
  },
];
