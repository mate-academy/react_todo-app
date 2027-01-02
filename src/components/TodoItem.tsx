import React, { useEffect, useRef, useState } from 'react';
import { Todo } from '../types/Todo'; import { useTodos } from '../context/TodoContext';

type Props = {
  todo: Todo;
};

export const TodoItem: React.FC<Props> = ({ todo }) => {
  const { todos, setTodos, inputRef } = useTodos();

  const [editedTitle, setEditedTitle] = useState(``);
  const [editingTodoId, setEditingTodoId] = useState<number | null>(null);

  const inputRefUpdate = useRef<HTMLInputElement>(null);

  const handleUpdate = (updatedTodo: Todo) => {
    setTodos(prevTodos =>
      prevTodos.map(item => (item.id === updatedTodo.id ? updatedTodo : item)),
    );
  };

  const handleDeleteTodo = (id: number) => {
    setTodos(prevTodos => prevTodos.filter(item => item.id !== id));
    inputRef.current?.focus();

    if (!todos.length) {
      localStorage.removeItem('todos');
    }
  };

  const savedEdit = () => {
    const newTitle = editedTitle.trim();

    if (!newTitle) {
      handleDeleteTodo(todo.id);
      setEditingTodoId(null);

      return;
    }

    if (newTitle !== todo.title) {
      handleUpdate({ ...todo, title: newTitle });
    }

    setEditingTodoId(null);
  };

  useEffect(() => {
    if (editingTodoId !== null && inputRefUpdate.current) {
      const input = inputRefUpdate.current;

      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  }, [editingTodoId]);

  return (
    <div
      data-cy="Todo"
      className={`${todo.completed ? 'todo completed' : 'todo'}`}
    >
      <label className="todo__status-label">
        <input
          data-cy="TodoStatus"
          type="checkbox"
          className="todo__status"
          checked={todo.completed}
          onChange={() => handleUpdate({ ...todo, completed: !todo.completed })}
        />
      </label>
      {editingTodoId === todo.id ? (
        <form
          onSubmit={event => {
            event.preventDefault();
            savedEdit();
          }}
        >
          <input
            data-cy="TodoTitleField"
            className="todo__title-field"
            ref={inputRefUpdate}
            value={editedTitle}
            onChange={event => setEditedTitle(event.target.value)}
            onBlur={savedEdit}
            placeholder="Empty todo will be deleted"
            onKeyUp={event => {
              if (event.key === 'Escape') {
                setEditedTitle(todo.title);
                setEditingTodoId(null);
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
            setEditingTodoId(todo.id);
          }}
        >
          {todo.title}
        </span>
      )}
      {editingTodoId !== todo.id && (
        <button
          type="button"
          className="todo__remove"
          data-cy="TodoDelete"
          onClick={() => handleDeleteTodo(todo.id)}
        >
          ×
        </button>
      )}
    </div>
  );
};
