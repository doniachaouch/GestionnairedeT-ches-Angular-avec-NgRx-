import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TodoState } from './todo.state';
import { Todo, Priority } from '../../shared/models/todo.model';

export const selectTodoState = createFeatureSelector<TodoState>('todos');

export const selectAllTodos = createSelector(
  selectTodoState,
  (state: TodoState) => state.todos
);

export const selectTodosByUserId = createSelector(
  selectAllTodos,
  (todos: Todo[], userId: string) => todos.filter(todo => todo.userId === userId)
);

export const selectCompletedTodos = createSelector(
  selectAllTodos,
  (todos: Todo[]) => todos.filter(todo => todo.completed)
);

export const selectPendingTodos = createSelector(
  selectAllTodos,
  (todos: Todo[]) => todos.filter(todo => !todo.completed)
);

export const selectTodosByPriority = createSelector(
  selectAllTodos,
  (todos: Todo[], priority: Priority) => todos.filter(todo => todo.priority === priority)
);

export const selectTodoById = createSelector(
  selectAllTodos,
  (todos: Todo[], id: string) => todos.find(todo => todo.id === id)
);

export const selectTodoLoading = createSelector(
  selectTodoState,
  (state: TodoState) => state.loading
);

export const selectTodoError = createSelector(
  selectTodoState,
  (state: TodoState) => state.error
);

export const selectTodosCount = createSelector(
  selectAllTodos,
  (todos: Todo[]) => todos.length
);

export const selectCompletedTodosCount = createSelector(
  selectCompletedTodos,
  (todos: Todo[]) => todos.length
);

export const selectPendingTodosCount = createSelector(
  selectPendingTodos,
  (todos: Todo[]) => todos.length
);
