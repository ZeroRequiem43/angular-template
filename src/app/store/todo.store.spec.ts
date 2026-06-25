import { TestBed } from '@angular/core/testing';
import { asyncScheduler, of, scheduled, throwError } from 'rxjs';
import { TodoApiService } from '@core/api/client/services/todo.service';
import { Todo } from '@core/types/todo.types';
import { TodoStore } from './todo.store';

describe('TodoStore rxMethods', () => {
  const mockTodos: Todo[] = [
    { id: '1', todo: 'Тест 1', completed: false },
    { id: '2', todo: 'Тест 2', completed: true },
  ];

  // Мокаем API сервис
  const mockTodoApiService = {
    getTodos: () => of(mockTodos),
    getTodosWithError: () => throwError(() => new Error('Ошибка сервера')),
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        TodoStore,
        { provide: TodoApiService, useValue: mockTodoApiService },
      ],
    });
  });

  describe('loadTodos', () => {
    it('должен успешно загрузить todos через синхронный поток', () => {
      const store = TestBed.inject(TodoStore);

      expect(store.isLoading()).toBe(false);

      store.loadTodos();

      // Проверяем, что стейт обновился, а флаг загрузки сбросился в false
      expect(store.todos()).toEqual(mockTodos);
      expect(store.isLoading()).toBe(false);
      expect(store.error()).toBeNull();
    });

    it('должен корректно обрабатывать асинхронный поток данных', async () => {
      const apiService = TestBed.inject(TodoApiService);

      // Имитируем вызов сервиса, добавляя к нему задержку
      vi.spyOn(apiService, 'getTodos').mockReturnValue(scheduled([mockTodos], asyncScheduler));

      const store = TestBed.inject(TodoStore);

      store.loadTodos();

      // Проверяем изменение синхронных данных, прежде чем проверять асинхронные
      expect(store.isLoading()).toBe(true);
      expect(store.todos()).toEqual([]);

      // Используем expect.poll для ожидания асинхронного эмита
      await expect.poll(() => store.isLoading()).toBe(false);
      expect(store.todos()).toEqual(mockTodos);
    });
  });

  describe('loadTodosWithError', () => {
    it('должен записывать текст ошибки в стейт при провале запроса', () => {
      const store = TestBed.inject(TodoStore);

      expect(store.error()).toBeNull();

      store.loadTodosWithError();

      // Проверяем, что ошибка поймана, isLoading сброшен, а список todos очищен
      expect(store.isLoading()).toBe(false);
      expect(store.error()).toBe('Ошибка сервера');
      expect(store.todos()).toEqual([]);
    });

    it('должен очищать прошлую ошибку и выставлять isLoading при повторном вызове', async () => {
      const apiService = TestBed.inject(TodoApiService);
      const store = TestBed.inject(TodoStore);

      // Сперва вызываем ошибку
      store.loadTodosWithError();
      expect(store.error()).toBe('Ошибка сервера');

      // Теперь мокаем метод на асинхронный стрим, чтобы успеть поймать промежуточное состояние
      vi.spyOn(apiService, 'getTodosWithError').mockReturnValue(scheduled([], asyncScheduler));

      // Запускаем повторно
      store.loadTodosWithError();

      // Проверяем первый такт (tap перед switchMap): старая ошибка должна очиститься, а флаг стать true
      expect(store.isLoading()).toBe(true);
      expect(store.error()).toBeNull();
    });
  });
});
