import React, { useContext, useState } from 'react';
import { TodoContext } from '../../context/TodoContext';
import classNames from 'classnames';
import { Filter } from '../../types/filter';

/* eslint-disable jsx-a11y/label-has-associated-control */
export const TodoList = () => {
  const context = useContext(TodoContext);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editedTitle, setEditedTitle] = useState('');

  const onSubmit = (id: number, event?: React.FormEvent<HTMLFormElement>) => {
    event?.preventDefault();

    const titleTrim = editedTitle.trim();

    if (!titleTrim) {
      context?.removeTodo(id);
    } else {
      context?.updateTodo(id, titleTrim);
    }

    setEditingId(null);
  };

  const visibleTodos = context?.todos.filter(todo => {
    if (context.filter === Filter.Completed) {
      return todo.completed;
    } else if (context.filter === Filter.Active) {
      return !todo.completed;
    }

    return true;
  });

  return (
    <section className="todoapp__main" data-cy="TodoList">
      {visibleTodos?.map(todo => {
        const { id, title, completed } = todo;
        const isEditing = editingId === id;

        return (
          <>
            <div
              data-cy="Todo"
              className={classNames('todo', { completed: completed })}
              key={id}
            >
              <label className="todo__status-label">
                <input
                  data-cy="TodoStatus"
                  type="checkbox"
                  className="todo__status"
                  checked={completed}
                  onClick={() => context?.toggleTodo(id)}
                />
              </label>

              {isEditing ? (
                <form onSubmit={event => onSubmit(id, event)}>
                  <input
                    data-cy="TodoTitleField"
                    className="todo__title-field"
                    value={editedTitle}
                    onChange={event => setEditedTitle(event.target.value)}
                    autoFocus
                    onBlur={() => onSubmit(id)}
                    onKeyUp={event => {
                      if (event.key === 'Escape') {
                        setEditingId(null);
                      }
                    }}
                  />
                </form>
              ) : (
                <>
                  <span
                    data-cy="TodoTitle"
                    className="todo__title"
                    onDoubleClick={() => {
                      setEditingId(id);
                      setEditedTitle(title);
                    }}
                  >
                    {title}
                  </span>
                  <button
                    type="button"
                    className="todo__remove"
                    data-cy="TodoDelete"
                    onClick={() => context?.removeTodo(id)}
                  >
                    ×
                  </button>
                </>
              )}
            </div>
          </>
        );
      })}

      {/* This todo is being edited */}

      {/* This todo is in loadind state */}
    </section>
  );
};
