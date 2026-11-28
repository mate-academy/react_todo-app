import React, { useContext } from 'react';
import { TodosContext, type Todo } from '../TodosContext';

type Props = {
  todo: Todo;
};

export const TodoItem: React.FC<Props> = ({ todo }) => {
  const context = useContext(TodosContext);

  if (!context) {
    throw new Error('TodoItem must be used within a TodosProvider');
  }

  const {
    todos,
    setTodos,
    editTodo,
    setEditTodo,
    editTodoId,
    setEditTodoId,
    newTodoField,
  } = context;

  return (
    <div
      data-cy="Todo"
      className={'todo' + (todo.completed === true ? ' completed' : '')}
    >
      <div className="todo__status-label">
        <input
          data-cy="TodoStatus"
          type="checkbox"
          checked={todo.completed}
          className="todo__status"
          onChange={() => {
            setTodos(
              todos.map(element => {
                if (todo.id === element.id) {
                  return {
                    ...element,
                    completed: !element.completed,
                  };
                } else {
                  return element;
                }
              }),
            );
          }}
        />
      </div>

      {todo.id === editTodoId ? (
        <input
          data-cy="TodoTitleField"
          type="text"
          className="todo__title-field"
          autoFocus
          value={editTodo}
          onBlur={() => {
            if (editTodo.trim() === '') {
              setTodos(
                todos.filter(item => {
                  return item.id !== editTodoId;
                }),
              );
              setEditTodoId(null);
            } else {
              setTodos(
                todos.map(currentTodo => {
                  if (currentTodo.id === editTodoId) {
                    return {
                      ...currentTodo,
                      title: editTodo.trim(),
                    };
                  } else {
                    return currentTodo;
                  }
                }),
              );

              setEditTodoId(null);
            }
          }}
          onChange={event => setEditTodo(event.target.value)}
          onKeyUp={event => {
            if (event.key === 'Enter') {
              if (editTodo.trim() === '') {
                setTodos(
                  todos.filter(item => {
                    return item.id !== editTodoId;
                  }),
                );
                setEditTodoId(null);
              } else {
                setTodos(
                  todos.map(item => {
                    if (item.id === editTodoId) {
                      return {
                        ...item,
                        title: editTodo.trim(),
                      };
                    } else {
                      return item;
                    }
                  }),
                );

                setEditTodoId(null);
              }
            } else if (event.key === 'Escape') {
              setEditTodo(todo.title);
              setEditTodoId(null);
            }
          }}
        />
      ) : (
        <>
          <span
            data-cy="TodoTitle"
            className="todo__title"
            onDoubleClick={() => {
              setEditTodoId(todo.id);
              setEditTodo(todo.title);
            }}
          >
            {todo.title}
          </span>

          <button
            type="button"
            className="todo__remove"
            data-cy="TodoDelete"
            onClick={() => {
              setTodos(todos.filter(element => todo.id !== element.id));
              newTodoField.current?.focus();
            }}
          >
            ×
          </button>
        </>
      )}
    </div>
  );
};
