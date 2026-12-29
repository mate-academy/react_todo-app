import { useContext } from 'react';
import { TodoAppContext } from '../../context/TodosContext';
import { Todo } from '../Todo/Todo';
import { StatusFilter } from '../../types/StatusFilter';

export const TodoList = () => {
  const { todos, currentFilter } = useContext(TodoAppContext);

  const filteredTodos = todos.filter(todo => {
    switch (currentFilter) {
      case StatusFilter.Active:
        return !todo.completed;

      case StatusFilter.Completed:
        return todo.completed;

      default:
        return true;
    }
  });

  return (
    <section className="todoapp__main" data-cy="TodoList">
      {filteredTodos.map(todo => (
        <Todo key={todo.id} todo={todo} />
      ))}
    </section>
  );
};
