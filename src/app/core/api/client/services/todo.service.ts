import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable, switchMap, throwError, timer } from 'rxjs';
import { Todo } from '@core/types/todo.types';

interface DummyTodosResponse {
  todos: Todo[];
}

@Injectable({ providedIn: 'root' })
export class TodoApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://dummyjson.com/todos';

  getTodos(): Observable<Todo[]> {
    return this.http
      .get<DummyTodosResponse>(`${this.baseUrl}?limit=10`)
      .pipe(map((response) => response.todos));
  }

  /**
   * Имитация долгой ошибки
   */
  getTodosWithError(): Observable<never> {
    return timer(3000).pipe(
      switchMap(() => throwError(() => new Error('Что-то пошло не так'))),
    );
  }
}
