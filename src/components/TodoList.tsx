import { useTodos } from '../context/TodoContext';
import { TodoItem } from './TodoItem';
import React from 'react';

export const TodoList: React.FC = () => {
  const { todos, filterTodo } = useTodos();

  const visibleTodos = todos.filter(todo => {
    if (filterTodo === 'active') {
      return !todo.completed;
    }

    if (filterTodo === 'completed') {
      return todo.completed;
    }

    return true;
  });

  return (
    <section className="todoapp__main" data-cy="TodoList">
      {visibleTodos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
        />
      ))}
    </section>
  );
};
