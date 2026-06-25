import { TestBed } from '@angular/core/testing';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { withLogger } from './withLogger';

describe('withLogger Feature', () => {
  // Создаём минимальный стор, который будет использовать тестируемую фичу
  const TestStore = signalStore(
    withState({ featureCount: 0 }),
    withMethods((store) => ({
      increment() {
        patchState(store, (state) => ({ featureCount: state.featureCount + 1 }));
      },
    })),

    // Подключаем тестируемую фичу
    withLogger('TestFeature'),
  );

  it('должен логировать начальное состояние и его изменения через Angular effect()', async () => {
    const consoleSpy = vi.spyOn(console, 'log');

    TestBed.configureTestingModule({
      providers: [TestStore],
    });

    const store = TestBed.inject(TestStore);

    await expect
      .poll(() => consoleSpy)
      .toHaveBeenCalledWith('TestFeature state changed', { featureCount: 0 });

    // Очищаем историю вызовов шпиона перед проверкой мутации
    consoleSpy.mockClear();

    // Изменяем стейт стора
    store.increment();

    await expect
      .poll(() => consoleSpy)
      .toHaveBeenCalledWith('TestFeature state changed', { featureCount: 1 });

    consoleSpy.mockRestore();
  });
});
