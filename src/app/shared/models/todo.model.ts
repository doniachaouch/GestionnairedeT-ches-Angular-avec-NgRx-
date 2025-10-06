export interface Todo {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  dueDate: Date;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
}

export enum Priority {
  LOW = 1,
  MEDIUM_LOW = 2,
  MEDIUM = 3,
  MEDIUM_HIGH = 4,
  HIGH = 5
}

export interface CreateTodoRequest {
  title: string;
  description: string;
  priority: Priority;
  dueDate: Date;
  userId: string;
}

export interface UpdateTodoRequest {
  id: string;
  title?: string;
  description?: string;
  priority?: Priority;
  dueDate?: Date;
  completed?: boolean;
}
