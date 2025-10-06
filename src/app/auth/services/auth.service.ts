import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { User } from '../../shared/models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUser: User | null = null;

  constructor() {}

  login(email: string): Observable<User> {
    const user: User = {
      id: email,
      email: email,
      name: email.split('@')[0],
      createdAt: new Date()
    };

    this.currentUser = user;

    return of(user).pipe(
      delay(500) // Simulation d'un délai de connexion
    );
  }

  logout(): Observable<void> {
    this.currentUser = null;
    return of(undefined).pipe(
      delay(200) // Simulation d'un délai de déconnexion
    );
  }

  getCurrentUser(): User | null {
    return this.currentUser;
  }

  isAuthenticated(): boolean {
    return this.currentUser !== null;
  }
}
