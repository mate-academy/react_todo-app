import { Todo } from '../types/Todo';
import { client } from '../utils/fetchClient';

export const USER_ID = 3521;

export const getTodos = () => {
  return client.get<Todo[]>(`/todos?userId=${USER_ID}`);
};

export const updateTodo = (todo: Todo) => {
  return client.patch<Todo>(`/todos/${todo.id}`, {
    title: todo.title,
    completed: todo.completed,
  });
};
