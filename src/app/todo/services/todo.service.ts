import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Todo, CreateTodoRequest, UpdateTodoRequest } from '../../shared/models/todo.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private todos: Todo[] = [];
  private nextId = 1;

  constructor() {
    // Initialisation avec quelques données d'exemple
    this.initializeMockData();
  }

  private initializeMockData(): void {
    const mockTodos: Todo[] = [
      {
        id: '1',
        title: 'Finaliser le projet Angular',
        description: 'Terminer l\'application de gestion de tâches avec NgRx',
        priority: 5,
        dueDate: new Date('2024-01-15'),
        completed: false,
        createdAt: new Date('2024-01-10'),
        updatedAt: new Date('2024-01-10'),
        userId: 'user1@example.com'
      },
      {
        id: '2',
        title: 'Réviser le code',
        description: 'Faire une revue de code et des tests',
        priority: 3,
        dueDate: new Date('2024-01-12'),
        completed: true,
        createdAt: new Date('2024-01-09'),
        updatedAt: new Date('2024-01-11'),
        userId: 'user1@example.com'
      }
    ];
    this.todos = mockTodos;
    this.nextId = 3;
  }

  getTodosByUserId(userId: string): Observable<Todo[]> {
    return of(this.todos.filter(todo => todo.userId === userId)).pipe(
      delay(500) 
    );
  }

  createTodo(todoRequest: CreateTodoRequest): Observable<Todo> {
    const newTodo: Todo = {
      id: this.nextId.toString(),
      ...todoRequest,
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.todos.push(newTodo);
    this.nextId++;

    return of(newTodo).pipe(
      delay(300) 
    );
  }

  updateTodo(todoRequest: UpdateTodoRequest): Observable<Todo> {
    const index = this.todos.findIndex(todo => todo.id === todoRequest.id);
    
    const updatedTodo: Todo = {
      ...this.todos[index],
      ...todoRequest,
      updatedAt: new Date()
    };

    this.todos[index] = updatedTodo;

    return of(updatedTodo).pipe(
      delay(300) 
    );
  }

  deleteTodo(id: string): Observable<void> {
    const index = this.todos.findIndex(todo => todo.id === id);
    this.todos.splice(index, 1);

    return of(undefined).pipe(
      delay(300) 
    );
  }
}
