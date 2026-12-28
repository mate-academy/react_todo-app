import { createRoot } from 'react-dom/client';

import './styles/index.scss';

import { App } from './App';
import { TodoAppProvider } from './context/TodosContext';

const container = document.getElementById('root') as HTMLDivElement;

createRoot(container).render(
  <TodoAppProvider>
    <App />
  </TodoAppProvider>,
);
