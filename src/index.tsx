import { createRoot } from 'react-dom/client';

import './styles/index.scss';

import { App } from './App';
import { TasksProvider } from './context/TasksContext';
import { FilterProvider } from './context/FilterContext';

const container = document.getElementById('root') as HTMLDivElement;

createRoot(container).render(
  <TasksProvider>
    <FilterProvider>
      <App />
    </FilterProvider>
  </TasksProvider>,
);
