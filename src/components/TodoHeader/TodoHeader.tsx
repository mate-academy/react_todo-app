import { useState, useContext } from 'react';
import { TodoContext } from '../../context/TodoContext';
import classNames from 'classnames';

export const TodoHeader = () => {
  const [query, setQuery] = useState('');
  const context = useContext(TodoContext);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const queryTrim = query.trim();

    if (queryTrim) {
      context?.addTodo(queryTrim);
      setQuery('');
    }
  };

  return (
    <header className="todoapp__header">
      {/* this button should have `active` class only if all todos are completed */}
      {Boolean(context?.todos.length) && (
        <button
          type="button"
          className={classNames('todoapp__toggle-all', {
            active: !Boolean(context?.countActive),
          })}
          data-cy="ToggleAllButton"
          onClick={() => context?.toggleAll()}
        />
      )}

      {/* Add a todo on form submit */}
      <form onSubmit={event => handleSubmit(event)}>
        <input
          data-cy="NewTodoField"
          autoFocus
          ref={context?.newTodoFieldRef}
          type="text"
          className="todoapp__new-todo"
          placeholder="What needs to be done?"
          value={query}
          onChange={event => setQuery(event.target.value)}
        />
      </form>
    </header>
  );
};
