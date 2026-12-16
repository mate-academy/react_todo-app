/* eslint-disable jsx-a11y/control-has-associated-label */
import React, { useState, useRef } from 'react';
import { useTodosDispatch, useTodos } from './context/TodosContext';
import { Filter } from './types/Filters';
import { TodoList } from './components/TodoList';
import { Footer } from './components/Footer';
import { Header } from './components/Header';

export const App: React.FC = () => {
  const dispatch = useTodosDispatch();
  const todos = useTodos();
  const activeTodosCount = todos.filter(todo => !todo.completed).length;
  const [filter, setFilter] = useState<Filter>('all');
  const newTodoField = useRef<HTMLInputElement>(null);

  const visibleTodos = todos.filter(todo => {
    switch (filter) {
      case 'active':
        return !todo.completed;
      case 'completed':
        return todo.completed;
      default:
        return true;
    }
  });

  const handleDelete = (todoId: number) => {
    dispatch({ type: 'delete', payload: todoId });
    newTodoField.current?.focus();
  };

  const handleClearCompleted = () => {
    dispatch({ type: 'clearCompleted' });
    newTodoField.current?.focus();
  };

  return (
    <div className="todoapp">
      <h1 className="todoapp__title">todos</h1>

      <div className="todoapp__content">
        <Header newTodoField={newTodoField} />

        {todos.length > 0 && (
          <TodoList todos={visibleTodos} onDelete={handleDelete} />
        )}

        {/* Hide the footer if there are no todos */}
        {todos.length > 0 && (
          <Footer
            activeTodosCount={activeTodosCount}
            hasCompletedTodos={todos.some(todo => todo.completed)}
            filter={filter}
            onFilterChange={setFilter}
            onClearCompleted={handleClearCompleted}
          />
        )}
      </div>
    </div>
  );
};
