import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { importProvidersFrom } from '@angular/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { authReducer } from './app/auth/store/auth.reducer';
import { todoReducer } from './app/todo/store/todo.reducer';
import { TodoEffects } from './app/todo/store/todo.effects';
import { AuthEffects } from './app/auth/store/auth.effects';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideStore({
      auth: authReducer,
      todos: todoReducer
    }),
    provideEffects([TodoEffects, AuthEffects]),
    provideStoreDevtools({
      maxAge: 25,
      logOnly: false,
      autoPause: true,
      trace: false,
      traceLimit: 75
    }),
    importProvidersFrom(BrowserAnimationsModule)
  ]
}).catch(err => console.error(err));
