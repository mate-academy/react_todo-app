import React, { useState } from "react";
import classNames from "classnames";
import type { Todo } from "../context/TodoContext";

interface Props {
  todo: Todo;
  onToggle: (todoId: number) => void;
  onDelete: (todoId: number) => void;
  onSave: (todoId: number, newTitle: string) => void;
}

export const TodoItem: React.FC<Props> = ({
  todo,
  onToggle,
  onDelete,
  onSave,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(todo.title);

  const saveChanges = () => {
    const trimmedTitle = editedTitle.trim();

    if (trimmedTitle === "") {
      onDelete(todo.id);
    } else {
      onSave(todo.id, trimmedTitle);
    }

    setIsEditing(false);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    saveChanges();
  };

  return (
    <div
      data-cy="Todo"
      className={classNames("todo", {
        completed: todo.completed,
      })}
    >
      <div className="todo__status-label">
        <input
          aria-label={`Mark ${todo.title} as completed`}
          data-cy="TodoStatus"
          type="checkbox"
          className="todo__status"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
      </div>

      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <input
            data-cy="TodoTitleField"
            autoFocus
            value={editedTitle}
            onChange={(event) => setEditedTitle(event.target.value)}
            onBlur={saveChanges}
            onKeyUp={(event) => {
              if (event.key === "Escape") {
                setEditedTitle(todo.title);
                setIsEditing(false);
              }
            }}
          />
        </form>
      ) : (
        <span
          data-cy="TodoTitle"
          className="todo__title"
          onDoubleClick={() => {
            setEditedTitle(todo.title);
            setIsEditing(true);
          }}
        >
          {todo.title}
        </span>
      )}

      {!isEditing && (
        <button
          type="button"
          className="todo__remove"
          data-cy="TodoDelete"
          onClick={() => onDelete(todo.id)}
        >
          ×
        </button>
      )}
    </div>
  );
};
