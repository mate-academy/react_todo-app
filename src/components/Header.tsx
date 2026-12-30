import React, { useContext, useEffect, useRef, useState } from 'react';
import classNames from 'classnames';

import { TasksContext } from '../context/TasksContext';

export const Header = () => {
  const { tasks, setTasks } = useContext(TasksContext);
  const [title, setTitle] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const isAllCompleted = tasks.every(task => task.completed);

  const handleToggleAll = () => {
    setTasks(current =>
      current.map(item => ({ ...item, completed: !isAllCompleted })),
    );
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const normalizedTitle = title.trim();

    if (!normalizedTitle) {
      return;
    }

    setTasks(current => [
      ...current,
      {
        id: +new Date(),
        title: normalizedTitle,
        completed: false,
      },
    ]);
    setTitle('');
  };

  useEffect(() => {
    inputRef.current?.focus();
  }, [tasks.length]);

  return (
    <header className="todoapp__header">
      {tasks.length > 0 && (
        <button
          type="button"
          className={classNames('todoapp__toggle-all', {
            active: isAllCompleted,
          })}
          data-cy="ToggleAllButton"
          onClick={() => handleToggleAll()}
        />
      )}

      <form onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          value={title}
          onChange={event => setTitle(event.target.value)}
          data-cy="NewTodoField"
          type="text"
          className="todoapp__new-todo"
          placeholder="What needs to be done?"
        />
      </form>
    </header>
  );
};
