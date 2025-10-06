import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, switchMap, catchError } from 'rxjs/operators';
import { TodoService } from '../services/todo.service';
import * as TodoActions from './todo.actions';

@Injectable()
export class TodoEffects {
  constructor(
    private actions$: Actions,
    private todoService: TodoService
  ) {}

  loadTodos$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TodoActions.loadTodos),
      switchMap(({ userId }) =>
        this.todoService.getTodosByUserId(userId).pipe(
          map(todos => TodoActions.loadTodosSuccess({ todos })),
          catchError(() => of(TodoActions.loadTodosFailure({ error: 'Impossible de charger les tâches' })))
        )
      )
    )
  );

  addTodo$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TodoActions.addTodo),
      switchMap(({ todo }) =>
        this.todoService.createTodo(todo).pipe(
          map(newTodo => TodoActions.addTodoSuccess({ todo: newTodo })),
          catchError(() => of(TodoActions.addTodoFailure({ error: 'Impossible d\'ajouter la tâche' })))
        )
      )
    )
  );

  updateTodo$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TodoActions.updateTodo),
      switchMap(({ todo }) =>
        this.todoService.updateTodo(todo).pipe(
          map(updatedTodo => TodoActions.updateTodoSuccess({ todo: updatedTodo })),
          catchError(() => of(TodoActions.updateTodoFailure({ error: 'Impossible de modifier la tâche' })))
        )
      )
    )
  );

  deleteTodo$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TodoActions.deleteTodo),
      switchMap(({ id }) =>
        this.todoService.deleteTodo(id).pipe(
          map(() => TodoActions.deleteTodoSuccess({ id })),
          catchError(() => of(TodoActions.deleteTodoFailure({ error: 'Impossible de supprimer la tâche' })))
        )
      )
    )
  );
}
