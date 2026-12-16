import { Filter } from '../types/Filters';
import { TodoFilter } from './TodoFilter';

type Props = {
  activeTodosCount: number;
  hasCompletedTodos: boolean;
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
  onClearCompleted: () => void;
};

export const Footer = ({
  activeTodosCount,
  hasCompletedTodos,
  filter,
  onFilterChange,
  onClearCompleted,
}: Props) => {
  const itemLabel = activeTodosCount === 1 ? 'item' : 'items';

  return (
    <footer className="todoapp__footer" data-cy="Footer">
      <span className="todo-count" data-cy="TodosCounter">
        {activeTodosCount} {itemLabel} left
      </span>

      {/* Active link should have the 'selected' class */}
      <TodoFilter filter={filter} onFilterChange={onFilterChange} />

      {/* this button should be disabled if there are no completed todos */}
      <button
        type="button"
        className="todoapp__clear-completed"
        data-cy="ClearCompletedButton"
        onClick={onClearCompleted}
        disabled={!hasCompletedTodos}
      >
        Clear completed
      </button>
    </footer>
  );
};
