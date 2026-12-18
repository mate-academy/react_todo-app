/* eslint-disable jsx-a11y/control-has-associated-label */
import React, { useContext, useRef, useState } from "react";
import { TodoContext } from "./context/TodoContext";
import { TodoItem } from "./components/TodoItem";

export const App: React.FC = () => {
  const context = useContext(TodoContext);
  const [newTodoTitle, setNewTodoTitle] = useState("");
  const [filter, setFilter] = useState("all");
  const newTodoField = useRef<HTMLInputElement>(null);

  if (!context) {
    throw new Error("TodoContext is not provided");
  }

  const { todos, setTodos } = context;
  const activeTodos = todos.filter((todo) => todo.completed === false);

  const visibleTodos = todos.filter((todo) => {
    if (filter === "active") {
      return todo.completed === false;
    }

    if (filter === "completed") {
      return todo.completed === true;
    }

    return true;
  });

  const handleToggle = (todoId: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === todoId ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const handleToggleAll = () => {
    const allCompleted = todos.every((todo) => todo.completed);

    setTodos(
      todos.map((todo) => ({
        ...todo,
        completed: !allCompleted,
      })),
    );
  };

  const handleDelete = (todoId: number) => {
    setTodos(todos.filter((todo) => todo.id !== todoId));
    newTodoField.current?.focus();
  };

  const handleSave = (todoId: number, newTitle: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === todoId ? { ...todo, title: newTitle } : todo,
      ),
    );
  };

  const handleClearCompleted = () => {
    setTodos(todos.filter((todo) => todo.completed === false));
    newTodoField.current?.focus();
  };

  const allCompleted =
    todos.length > 0 && todos.every((todo) => todo.completed);

  return (
    <div className="todoapp">
      <h1 className="todoapp__title">todos</h1>

      <div className="todoapp__content">
        <header className="todoapp__header">
          {/* this button should have `active` class only if all todos are completed */}
          {todos.length > 0 && (
            <button
              type="button"
              className={`todoapp__toggle-all ${allCompleted ? "active" : ""}`}
              data-cy="ToggleAllButton"
              onClick={handleToggleAll}
            />
          )}

          {/* Add a todo on form submit */}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (newTodoTitle.trim() === "") {
                return;
              }
              const todoIds = todos.map((todo) => todo.id);
              const maxId = Math.max(0, ...todoIds);
              const newTodo = {
                id: maxId + 1,
                title: newTodoTitle.trim(),
                completed: false,
              };
              setTodos([...todos, newTodo]);
              setNewTodoTitle("");
            }}
          >
            <input
              ref={newTodoField}
              autoFocus
              data-cy="NewTodoField"
              type="text"
              className="todoapp__new-todo"
              placeholder="What needs to be done?"
              value={newTodoTitle}
              onChange={(event) => setNewTodoTitle(event.target.value)}
            />
          </form>
        </header>

        <section className="todoapp__main" data-cy="TodoList">
          {visibleTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggle}
              onDelete={handleDelete}
              onSave={handleSave}
            />
          ))}
        </section>

        {/* Hide the footer if there are no todos */}
        {todos.length > 0 && (
          <footer className="todoapp__footer" data-cy="Footer">
            <span className="todo-count" data-cy="TodosCounter">
              {activeTodos.length === 1
                ? "1 item left"
                : `${activeTodos.length} items left`}
            </span>

            {/* Active link should have the 'selected' class */}
            <nav className="filter" data-cy="Filter">
              <a
                href="#/"
                className={`filter__link ${filter === "all" ? "selected" : ""}`}
                data-cy="FilterLinkAll"
                onClick={() => setFilter("all")}
              >
                All
              </a>

              <a
                href="#/active"
                className={`filter__link ${filter === "active" ? "selected" : ""}`}
                data-cy="FilterLinkActive"
                onClick={() => setFilter("active")}
              >
                Active
              </a>

              <a
                href="#/completed"
                className={`filter__link ${filter === "completed" ? "selected" : ""}`}
                data-cy="FilterLinkCompleted"
                onClick={() => setFilter("completed")}
              >
                Completed
              </a>
            </nav>

            {/* this button should be disabled if there are no completed todos */}
            <button
              type="button"
              className="todoapp__clear-completed"
              data-cy="ClearCompletedButton"
              onClick={handleClearCompleted}
              disabled={todos.every((todo) => todo.completed === false)}
            >
              Clear completed
            </button>
          </footer>
        )}
      </div>
    </div>
  );
};
