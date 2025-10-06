import { Component, OnInit, OnDestroy } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { Todo } from '../../../shared/models/todo.model';
import { User } from '../../../shared/models/user.model';
import * as TodoActions from '../../store/todo.actions';
import { selectAllTodos, selectTodoLoading } from '../../store/todo.selectors';
import { selectUser } from '../../../auth/store/auth.selectors';
import { TodoFormComponent } from '../../components/todo-form/todo-form.component';

@Component({
  selector: 'app-todos-page',
  templateUrl: './todos-page.component.html',
  styleUrls: ['./todos-page.component.css'],
  standalone: true,
  imports: [CommonModule, TodoFormComponent]
})
export class TodosPageComponent implements OnInit, OnDestroy {
  todos$: Observable<Todo[]>;
  loading$: Observable<boolean>;
  user$: Observable<User | null>;
  showAddForm = false;
  editingTodo: Todo | null = null;
  
  private destroy$ = new Subject<void>();

  constructor(private store: Store) {
    this.todos$ = this.store.select(selectAllTodos);
    this.loading$ = this.store.select(selectTodoLoading);
    this.user$ = this.store.select(selectUser);
  }

  ngOnInit(): void {
    // Charger les tâches lors de l'initialisation du composant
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

  onAddTodo(): void {
    this.showAddForm = true;
    this.editingTodo = null;
  }

  onEditTodo(todo: Todo): void {
    this.editingTodo = todo;
    this.showAddForm = true;
  }

  onFormSubmitted(): void {
    this.showAddForm = false;
    this.editingTodo = null;
  }

  onFormCancelled(): void {
    this.showAddForm = false;
    this.editingTodo = null;
  }

  onToggleComplete(todo: Todo): void {
    const updatedTodo = { ...todo, completed: !todo.completed };
    this.store.dispatch(TodoActions.updateTodo({ todo: updatedTodo }));
  }

  onDeleteTodo(todoId: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
      this.store.dispatch(TodoActions.deleteTodo({ id: todoId }));
    }
  }

  getPriorityClass(priority: number): string {
    return `priority-${priority}`;
  }

  getPriorityText(priority: number): string {
    const priorityMap: { [key: number]: string } = {
      1: 'Faible',
      2: 'Moyenne-Faible',
      3: 'Moyenne',
      4: 'Moyenne-Élevée',
      5: 'Élevée'
    };
    return priorityMap[priority] || 'Inconnue';
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString();
  }
}
