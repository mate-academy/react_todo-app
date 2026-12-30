import { useContext, useEffect, useRef, useState } from 'react';
import classNames from 'classnames';

import { TasksContext } from '../context/TasksContext';
import { FilterContext } from '../context/FilterContext';

import { Task } from '../types/Task';

export const Tasks = () => {
  const { tasks, setTasks } = useContext(TasksContext);
  const { selectedFilter } = useContext(FilterContext);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const getFilteredTasks = () => {
    switch (selectedFilter) {
      case 'active':
        return tasks.filter(task => !task.completed);
      case 'completed':
        return tasks.filter(task => task.completed);

      default:
        return tasks;
    }
  };

  const handleToggleTask = (id: number) => {
    setTasks(current =>
      current.map(item =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  };

  const handleDeleteTask = (id: number) => {
    setTasks(current => current.filter(item => item.id !== id));
  };

  const handleEditingTask = (task: Task) => {
    setEditingId(task.id);
    setNewTitle(task.title);
  };

  const handleCloseEditingTask = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      setEditingId(null);
    }
  };

  const handleSaveTask = (id: number) => {
    const normalizedTitle = newTitle.trim();

    if (normalizedTitle) {
      setTasks(current =>
        current.map(item =>
          item.id === id ? { ...item, title: normalizedTitle } : item,
        ),
      );
    } else {
      handleDeleteTask(id);
    }

    setEditingId(null);
  };

  useEffect(() => {
    inputRef.current?.focus();
  }, [editingId]);

  return (
    <section className="todoapp__main" data-cy="TodoList">
      {getFilteredTasks().map(task => (
        <div
          key={task.id}
          data-cy="Todo"
          className={classNames('todo', {
            completed: task.completed,
          })}
        >
          <label className="todo__status-label">
            <input
              data-cy="TodoStatus"
              type="checkbox"
              className="todo__status"
              onChange={() => handleToggleTask(task.id)}
              checked={task.completed}
              aria-label="Toggle todo status"
            />
          </label>

          {editingId === task.id ? (
            <form
              onSubmit={event => {
                event.preventDefault();
                handleSaveTask(task.id);
              }}
            >
              <input
                data-cy="TodoTitleField"
                type="text"
                className="todo__title-field"
                placeholder="Empty todo will be deleted"
                onChange={event => setNewTitle(event.target.value)}
                value={newTitle}
                ref={inputRef}
                onKeyUp={handleCloseEditingTask}
                onBlur={() => handleSaveTask(task.id)}
              />
            </form>
          ) : (
            <>
              <span
                data-cy="TodoTitle"
                className="todo__title"
                onDoubleClick={() => handleEditingTask(task)}
              >
                {task.title}
              </span>

              <button
                type="button"
                className="todo__remove"
                data-cy="TodoDelete"
                onClick={() => handleDeleteTask(task.id)}
              >
                ×
              </button>
            </>
          )}
        </div>
      ))}
    </section>
  );
};
