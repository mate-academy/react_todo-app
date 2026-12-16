import { useState, RefObject, FormEvent } from 'react';
import classNames from 'classnames';
import { useTodos, useTodosDispatch } from '../context/TodosContext';

type Props = {
  newTodoField: RefObject<HTMLInputElement>;
};

export const Header = ({ newTodoField }: Props) => {
  const [title, setTitle] = useState('');
  const todos = useTodos();
  const dispatch = useTodosDispatch();

  const allCompleted = todos.every(todo => todo.completed);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      return;
    }

    dispatch({
      type: 'add',
      payload: {
        id: Date.now(),
        title: trimmedTitle,
        completed: false,
      },
    });

    setTitle('');
  };

  const handleToggleAll = () => {
    dispatch({ type: 'toggleAll' });
  };

  return (
    <header className="todoapp__header">
      {todos.length > 0 && (
        <button
          type="button"
          aria-label="Toggle all todos"
          className={classNames('todoapp__toggle-all', {
            active: allCompleted,
          })}
          data-cy="ToggleAllButton"
          onClick={handleToggleAll}
        />
      )}

      <form onSubmit={handleSubmit}>
        <input
          data-cy="NewTodoField"
          type="text"
          className="todoapp__new-todo"
          placeholder="What needs to be done?"
          value={title}
          autoFocus
          ref={newTodoField}
          onChange={event => setTitle(event.target.value)}
        />
      </form>
    </header>
  );
};
