import { Todo } from '../types/Todo';
import classNames from 'classnames';
import { useTodosDispatch } from '../context/TodosContext';
import { useState } from 'react';

type Props = {
  todo: Todo;
  onDelete: () => void;
};

export const TodoItem = ({ todo, onDelete }: Props) => {
  const dispatch = useTodosDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(todo.title);
  const saveTitle = () => {
    const trimmedTitle = editedTitle.trim();

    if (!trimmedTitle) {
      dispatch({ type: 'delete', payload: todo.id });
    } else {
      dispatch({
        type: 'edit',
        payload: { id: todo.id, title: trimmedTitle },
      });
    }

    setIsEditing(false);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    saveTitle();
  };

  const handleKeyUp = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      setEditedTitle(todo.title);
      setIsEditing(false);
    }
  };

  const handleStartEditing = () => {
    setEditedTitle(todo.title);
    setIsEditing(true);
  };

  return (
    <div
      data-cy="Todo"
      className={classNames('todo', { completed: todo.completed })}
    >
      <label className="todo__status-label" htmlFor={`todo-status-${todo.id}`}>
        <input
          id={`todo-status-${todo.id}`}
          aria-label={`Mark ${todo.title} as ${
            todo.completed ? 'active' : 'completed'
          }`}
          data-cy="TodoStatus"
          type="checkbox"
          className="todo__status"
          checked={todo.completed}
          onChange={() => dispatch({ type: 'toggle', payload: todo.id })}
        />
      </label>

      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <input
            data-cy="TodoTitleField"
            type="text"
            className="todo__title-field"
            placeholder="Empty todo will be deleted"
            value={editedTitle}
            onChange={event => setEditedTitle(event.target.value)}
            autoFocus
            onBlur={saveTitle}
            onKeyUp={handleKeyUp}
          />
        </form>
      ) : (
        <>
          <span
            data-cy="TodoTitle"
            className="todo__title"
            onDoubleClick={handleStartEditing}
          >
            {todo.title}
          </span>

          <button
            type="button"
            className="todo__remove"
            data-cy="TodoDelete"
            onClick={onDelete}
          >
            ×
          </button>
        </>
      )}
    </div>
  );
};
