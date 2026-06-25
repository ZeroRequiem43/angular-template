import { computed, inject, linkedSignal } from '@angular/core';
import { of, pipe, tap } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { patchState, signalStore, withComputed, withLinkedState, withMethods, withProps, withState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { TodoApiService } from '@core/api/client/services/todo.service';
import { Todo, TodoState } from '@core/types/todo.types';
import { tapResponse } from '@ngrx/operators';
import { CountStore } from './count.store';

const initialState: TodoState = {
  todos: [],
  isLoading: false,
  error: null,
};

export const TodoStore = signalStore(
  withState(initialState),

  withComputed(({ todos }) => ({
    activeCount: computed(() => todos().filter((t) => !t.completed).length),
  })),

  withProps(() => ({
    todoApiService: inject(TodoApiService),
  })),

  withMethods(({todoApiService, ...state}) => ({
    addTodo(todo: Todo): void {
      patchState(state, { todos: [...state.todos(), todo] });
    },

    toggleTodo(id: string): void {
      patchState(state, {
        todos: state.todos().map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
      });
    },

    loadTodos: rxMethod<void>(
      pipe(
        tap(() => patchState(state, { isLoading: true, error: null })),
        switchMap(() =>
          todoApiService.getTodos().pipe(
            tapResponse({
              next: (todos) => patchState(state, { todos, isLoading: false }),
              error: (error: Error) => patchState(state, { error: error.message, isLoading: false }),
            })
          ),
        ),
      ),
    ),

    loadTodosWithError: rxMethod<void>(
      pipe(
        tap(() => patchState(state, { isLoading: true, error: null, todos: [] })),
        switchMap(() =>
          todoApiService.getTodosWithError().pipe(
            tap((todos) => patchState(state, { todos, isLoading: false })),
            catchError((error: Error) => {
              patchState(state, { error: error.message, isLoading: false });
              return of(null);
            }),
          ),
        ),
      ),
    ),
  })),

  withLinkedState(({ todos }) => ({
    lastCompletedTodo: linkedSignal<Todo[], Todo | null>({
      source: todos,
      computation: (newTodos, previous) => {
        if (!previous) return null;

        const justCompleted = newTodos.find(newTodo => {
          const oldTodo = previous.source.find(o => o.id === newTodo.id);
          return newTodo.completed && (!oldTodo || !oldTodo.completed);
        });

        return justCompleted ?? previous.value;
      },
    }),
  })),
);
