import React, { useEffect, useState } from 'react';
import { useTodos } from '../context/TodoContext';

export const TodoHeader: React.FC = () => {
  const { todos, setTodos, inputRef } = useTodos();
  const [query, setQuery] = useState('');
  const [isAdding] = useState(false);

  const handleToggleAll = () => {
    const nextCompleted = !todos.every(todo => todo.completed);

    setTodos(prev =>
      prev.map(
        todo => ({ ...todo, completed: nextCompleted })));
  };

  const handleAddTodo = (event: React.FormEvent) => {
    event.preventDefault();
    const title = query.trim();

    if (!title) {
      return;
    }

    setTodos(prev => [...prev, { id: Date.now(), title, completed: false, userId: 0 }]);
    setQuery('');
  };

  useEffect(() => {
    if (!isAdding) {
      inputRef.current?.focus();
    }
  }, [isAdding]);

  return (
    <header className="todoapp__header">
      {todos.length > 0 && (
        <button
          type="button"
          className={`todoapp__toggle-all ${todos.every(todo => todo.completed) ? `active` : ''}`}
          onClick={handleToggleAll}
          data-cy="ToggleAllButton"
        />
      )}

      <form onSubmit={handleAddTodo}>
        <input
          data-cy="NewTodoField"
          type="text"
          value={query}
          onChange={event => setQuery(event.target.value)}
          disabled={isAdding}
          ref={inputRef}
          className="todoapp__new-todo"
          placeholder="What needs to be done?"
          autoFocus
        />
      </form>
    </header>
  );
};
