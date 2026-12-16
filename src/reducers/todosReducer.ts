import { Todo } from '../types/Todo';

export type Action =
  | { type: 'add'; payload: Todo }
  | { type: 'delete'; payload: number }
  | { type: 'toggle'; payload: number }
  | { type: 'clearCompleted' }
  | { type: 'toggleAll' }
  | { type: 'edit'; payload: { id: number; title: string } };

export function todosReducer(state: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case 'add':
      return [...state, action.payload];
    case 'delete':
      return state.filter(todo => todo.id !== action.payload);
    case 'toggle':
      return state.map(todo => {
        if (todo.id === action.payload) {
          return {
            ...todo,
            completed: !todo.completed,
          };
        }

        return todo;
      });
    case 'clearCompleted':
      return state.filter(todo => !todo.completed);
    case 'toggleAll': {
      const allCompleted = state.every(todo => todo.completed);

      return state.map(todo => ({ ...todo, completed: !allCompleted }));
    }

    case 'edit':
      return state.map(todo => {
        if (todo.id === action.payload.id) {
          return { ...todo, title: action.payload.title };
        }

        return todo;
      });

    default:
      return state;
  }
}
