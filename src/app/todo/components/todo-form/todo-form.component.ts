import { Component, OnInit, Input, Output, EventEmitter, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { Todo, Priority } from '../../../shared/models/todo.model';
import { User } from '../../../shared/models/user.model';
import * as TodoActions from '../../store/todo.actions';
import { selectUser } from '../../../auth/store/auth.selectors';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.css'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule]
})
export class TodoFormComponent implements OnInit, OnDestroy {
  @Input() todo: Todo | null = null;
  @Input() isEditing = false;
  @Output() formSubmitted = new EventEmitter<void>();
  @Output() formCancelled = new EventEmitter<void>();

  todoForm: FormGroup;
  user$: Observable<User | null>;
  loading$: Observable<boolean>;
  
  private destroy$ = new Subject<void>();

  priorityOptions = [
    { value: Priority.LOW, label: 'Faible (1)' },
    { value: Priority.MEDIUM_LOW, label: 'Moyenne-Faible (2)' },
    { value: Priority.MEDIUM, label: 'Moyenne (3)' },
    { value: Priority.MEDIUM_HIGH, label: 'Moyenne-Élevée (4)' },
    { value: Priority.HIGH, label: 'Élevée (5)' }
  ];

  constructor(
    private fb: FormBuilder,
    private store: Store
  ) {
    this.todoForm = this.fb.group({
      title: ['', [Validators.required]],
      description: ['', [Validators.required]],
      priority: [Priority.MEDIUM, [Validators.required]],
      dueDate: ['', [Validators.required]]
    });

    this.user$ = this.store.select(selectUser);
    this.loading$ = this.store.select(state => (state as any).todos.loading);
  }

  ngOnInit(): void {
    if (this.isEditing && this.todo) {
      this.todoForm.patchValue({
        title: this.todo.title,
        description: this.todo.description,
        priority: this.todo.priority,
        dueDate: this.formatDateForInput(this.todo.dueDate)
      });
    }

  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onSubmit(): void {
    if (this.todoForm.valid) {
      const formValue = this.todoForm.value;
      
      if (this.isEditing && this.todo) {
        // Mettre à jour une tâche existante
        const updateRequest = {
          id: this.todo.id,
          title: formValue.title,
          description: formValue.description,
          priority: formValue.priority,
          dueDate: new Date(formValue.dueDate)
        };
        this.store.dispatch(TodoActions.updateTodo({ todo: updateRequest }));
        this.formSubmitted.emit();
      } else {
        // Créer une nouvelle tâche - récupérer l'utilisateur depuis le store
        this.user$.pipe(
          takeUntil(this.destroy$)
        ).subscribe(user => {
          if (user) {
            const createRequest = {
              title: formValue.title,
              description: formValue.description,
              priority: formValue.priority,
              dueDate: new Date(formValue.dueDate),
              userId: user.id
            };
            this.store.dispatch(TodoActions.addTodo({ todo: createRequest }));
            this.formSubmitted.emit();
          }
        });
      }
    } else {
      this.markFormGroupTouched();
    }
  }

  onCancel(): void {
    this.formCancelled.emit();
  }

  private markFormGroupTouched(): void {
    Object.keys(this.todoForm.controls).forEach(key => {
      const control = this.todoForm.get(key);
      control?.markAsTouched();
    });
  }

  private formatDateForInput(date: Date): string {
    return new Date(date).toISOString().split('T')[0];
  }


  get title() {
    return this.todoForm.get('title');
  }

  get description() {
    return this.todoForm.get('description');
  }

  get priority() {
    return this.todoForm.get('priority');
  }

  get dueDate() {
    return this.todoForm.get('dueDate');
  }
}
