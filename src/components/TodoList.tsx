import React, { useContext } from 'react';
import { TodosContext } from '../TodosContext';
import { TodoItem } from './TodoItem';

export const TodoList: React.FC = () => {
  const context = useContext(TodosContext);

  if (!context) {
    throw new Error('TodoList must be used within a TodosProvider');
  }

  const { todos, filter } = context;

  const visibleTodos = todos.filter(element => {
    if (filter === 'active') {
      return element.completed === false;
    } else if (filter === 'completed') {
      return element.completed === true;
    } else {
      return true;
    }
  });

  return (
    <>
      {todos.length > 0 && (
        <section className="todoapp__main" data-cy="TodoList">
          {visibleTodos.map(todo => {
            return <TodoItem todo={todo} key={todo.id} />;
          })}
        </section>
      )}
    </>
  );
};
