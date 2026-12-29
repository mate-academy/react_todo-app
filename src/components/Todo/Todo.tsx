import classNames from 'classnames';
import { Todo as TodoType } from '../../types/Todo';
import { useContext, useState, useRef, useEffect } from 'react';
import { TodoAppContext } from '../../context/TodosContext';

type Props = {
  todo: TodoType;
};

export const Todo: React.FC<Props> = ({ todo }) => {
  const { setTodos } = useContext(TodoAppContext);
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);

  const field = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing) {
      field.current?.focus();
    }
  }, [isEditing]);

  function handleSaveTitle() {
    const newTitle = title.trim();

    if (!newTitle) {
      setTodos(prevTodos =>
        prevTodos.filter(prevTodo => prevTodo.id !== todo.id),
      );

      return;
    }

    setTodos(prevTodos =>
      prevTodos.map(prevTodo =>
        prevTodo.id === todo.id ? { ...prevTodo, title: newTitle } : prevTodo,
      ),
    );

    setIsEditing(false);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    handleSaveTitle();
  }

  function handleKeyUp(event: React.KeyboardEvent<HTMLFormElement>) {
    if (event.key === 'Escape') {
      setTitle(todo.title);
      setIsEditing(false);
    }
  }

  function handleToggleStatus() {
    setTodos(prevTodos =>
      prevTodos.map(prevTodo =>
        prevTodo.id === todo.id
          ? { ...prevTodo, completed: !prevTodo.completed }
          : prevTodo,
      ),
    );
  }

  return (
    <div
      data-cy="Todo"
      className={classNames('todo', { completed: todo.completed })}
    >
      <label className="todo__status-label" aria-label="Toggle todo status">
        <input
          data-cy="TodoStatus"
          type="checkbox"
          className="todo__status"
          checked={todo.completed}
          onChange={handleToggleStatus}
        />
      </label>

      {isEditing && (
        <form
          onSubmit={handleSubmit}
          onBlur={() => {
            handleSaveTitle();
          }}
          onKeyUp={handleKeyUp}
        >
          <input
            data-cy="TodoTitleField"
            type="text"
            value={title}
            ref={field}
            className="todo__title-field"
            placeholder="Empty todo will be deleted"
            onChange={event => setTitle(event.target.value)}
          />
        </form>
      )}

      {!isEditing && (
        <>
          <span
            data-cy="TodoTitle"
            className="todo__title"
            onDoubleClick={() => {
              setTitle(todo.title);
              setIsEditing(true);
            }}
          >
            {todo.title}
          </span>

          <button
            type="button"
            className="todo__remove"
            data-cy="TodoDelete"
            onClick={() =>
              setTodos(prevTodos =>
                prevTodos.filter(prevTodo => prevTodo.id !== todo.id),
              )
            }
          >
            ×
          </button>
        </>
      )}
    </div>
  );
};
