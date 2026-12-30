import React, { useState } from 'react';
import { Status } from '../types/Status';

type FilterContextValue = {
  selectedFilter: Status;
  setSelectedFilter: React.Dispatch<React.SetStateAction<Status>>;
};

export const FilterContext = React.createContext<FilterContextValue>({
  selectedFilter: 'all',
  setSelectedFilter: () => {},
});

type Props = {
  children: React.ReactNode;
};

export const FilterProvider: React.FC<Props> = ({ children }) => {
  const [selectedFilter, setSelectedFilter] = useState<Status>('all');

  const value = {
    selectedFilter,
    setSelectedFilter,
  };

  return (
    <FilterContext.Provider value={value}>{children}</FilterContext.Provider>
  );
};
