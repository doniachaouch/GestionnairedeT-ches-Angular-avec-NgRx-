import { Component, OnInit, OnDestroy } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable, Subject, combineLatest } from 'rxjs';
import { takeUntil, map } from 'rxjs/operators';
import { Todo } from '../../../shared/models/todo.model';
import { User } from '../../../shared/models/user.model';
import * as TodoActions from '../../store/todo.actions';
import { selectAllTodos, selectTodoLoading, selectTodoError } from '../../store/todo.selectors';
import { selectUser } from '../../../auth/store/auth.selectors';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css']
})
export class TodoListComponent implements OnInit, OnDestroy {
  todos$: Observable<Todo[]>;
  loading$: Observable<boolean>;
  error$: Observable<string | null>;
  user$: Observable<User | null>;
  
  private destroy$ = new Subject<void>();

  constructor(private store: Store) {
    this.todos$ = this.store.select(selectAllTodos);
    this.loading$ = this.store.select(selectTodoLoading);
    this.error$ = this.store.select(selectTodoError);
    this.user$ = this.store.select(selectUser);
  }

  ngOnInit(): void {
    // Load todos when component initializes
    this.user$.pipe(
      takeUntil(this.destroy$)
    ).subscribe(user => {
      if (user) {
        this.store.dispatch(TodoActions.loadTodos({ userId: user.id }));
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onToggleComplete(todoId: string): void {
    this.store.dispatch(TodoActions.toggleTodoComplete({ id: todoId }));
  }

  onDeleteTodo(todoId: string): void {
    if (confirm('Are you sure you want to delete this todo?')) {
      this.store.dispatch(TodoActions.deleteTodo({ id: todoId }));
    }
  }

  onEditTodo(todo: Todo): void {
    // This will be handled by the todo-form component
    // For now, we'll just log it
    console.log('Edit todo:', todo);
  }

  getPriorityClass(priority: number): string {
    return `priority-${priority}`;
  }

  getPriorityText(priority: number): string {
    const priorityMap: { [key: number]: string } = {
      1: 'Low',
      2: 'Medium Low',
      3: 'Medium',
      4: 'Medium High',
      5: 'High'
    };
    return priorityMap[priority] || 'Unknown';
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString();
  }
}