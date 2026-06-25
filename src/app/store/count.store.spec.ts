import { TestBed } from '@angular/core/testing';
import { patchState } from '@ngrx/signals';
import { unprotected } from '@ngrx/signals/testing';
import { CountStore } from './count.store';


describe('CountStore', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CountStore],
    });
  });

  it('должен инициализироваться с начальным состоянием', () => {
    const store = TestBed.inject(CountStore);

    expect(store.count()).toBe(0);
    expect(store.value()).toBe(10);
    expect(store.current()).toBe(10);
  });

  it('должен инкрементировать count и current через публичные методы', () => {
    const store = TestBed.inject(CountStore);

    store.incrementCount();
    expect(store.count()).toBe(1);

    store.incrementCurrent();
    expect(store.current()).toBe(11);
    expect(store.value()).toBe(10);
  });

  it('должен сбрасывать current при изменении value (проверка linkedSignal)', () => {
    const store = TestBed.inject(CountStore);

    store.incrementCurrent();
    expect(store.current()).toBe(11);

    store.changeValue(42);

    expect(store.value()).toBe(42);
    expect(store.current()).toBe(42);
  });

  it('должен корректно отрабатывать linkedSignal при прямом патче через unprotected', () => {
    const store = TestBed.inject(CountStore);

    patchState(unprotected(store), { value: 100 });

    expect(store.value()).toBe(100);
    expect(store.current()).toBe(100);
  });

  it('должен инкрементировать count каждые 2 секунды в хуке onInit', async () => {
    vi.useFakeTimers();

    const store = TestBed.inject(CountStore);
    expect(store.count()).toBe(0);

    vi.advanceTimersByTime(2000);
    expect(store.count()).toBe(1);

    vi.advanceTimersByTime(4000);
    expect(store.count()).toBe(3);

    // Возвращаем реальное время обратно
    vi.useRealTimers();
  });

  it('должен вызывать логи в хуке onDestroy при уничтожении контекста', () => {
    const consoleSpy = vi.spyOn(console, 'log');
    const store = TestBed.inject(CountStore);

    store.incrementCount(); // count = 1

    // Триггерим onDestroy через сброс тестового модуля
    TestBed.resetTestingModule();

    expect(consoleSpy).toHaveBeenCalledWith('count on destroy:', 1);
    consoleSpy.mockRestore();
  });
});
