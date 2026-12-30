/* eslint-disable jsx-a11y/control-has-associated-label */
import React, { useContext } from 'react';
import { TasksContext } from './context/TasksContext';

import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Tasks } from './components/Tasks';

export const App: React.FC = () => {
  const { tasks } = useContext(TasksContext);

  return (
    <div className="todoapp">
      <h1 className="todoapp__title">todos</h1>

      <div className="todoapp__content">
        <Header />

        {tasks.length > 0 && <Tasks />}

        {tasks.length > 0 && <Footer />}
      </div>
    </div>
  );
};
