import { useContext, useState, useRef, useEffect } from 'react';
import { TodoAppContext } from '../../context/TodosContext';

export const NewTodo = () => {
  const [title, setTitle] = useState('');
  const { todos, setTodos } = useContext(TodoAppContext);

  const field = useRef<HTMLInputElement>(null);

  useEffect(() => {
    field.current?.focus();
  }, [todos.length]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newTitle = title.trim();

    if (!newTitle) {
      return;
    }

    setTodos(prevTodos => [
      ...prevTodos,
      {
        id: Math.max(0, ...prevTodos.map(todo => todo.id)) + 1,
        title: newTitle,
        completed: false,
      },
    ]);

    setTitle('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        data-cy="NewTodoField"
        type="text"
        value={title}
        ref={field}
        className="todoapp__new-todo"
        placeholder="What needs to be done?"
        onChange={event => setTitle(event.target.value)}
      />
    </form>
  );
};
