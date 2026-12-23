import React, { useContext } from 'react';
import { TodosContext } from '../../context/TodosContext';
import { TodoItem } from '../TodoItem/TodoItem';
import { Status } from '../../types/Status';

export const TodoList = () => {
  const { todos, filter } = useContext(TodosContext);

  const visibleTodos = todos.filter(todo => {
    if (filter === Status.Active) {
      return !todo.completed;
    }

    if (filter === Status.Completed) {
      return todo.completed;
    }

    return true;
  });

  return (
    <section className="todoapp__main" data-cy="TodoList">
      {visibleTodos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </section>
  );
};
