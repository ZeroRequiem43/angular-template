import { linkedSignal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';
import { patchState, signalStore, withHooks, withLinkedState, withMethods, withState } from '@ngrx/signals';
import { CountState } from '@core/types/tasks.types';
import { withLogger } from './features/withLogger';


const initialState: CountState = {
  count: 0,
  value: 10,
};

export const CountStore = signalStore(
  withState(initialState),

  withLinkedState((store) => ({
    current: linkedSignal({
      source: () => store.value(),

      // Как только value изменится - current сбросится в это же значение
      computation: (newValue) => newValue,
    }),
  })),

  withMethods((store) => ({
    incrementCount(): void {
      patchState(store, (state) => ({ count: state.count + 1 }));
    },
    incrementCurrent(): void {
      patchState(store, (state) => ({ current: state.current + 1 }));
    },
    changeValue(newValue: number): void {
      patchState(store, { value: newValue });
    },
  })),

  withHooks({
    onInit(store) {
      interval(2_000)
        .pipe(takeUntilDestroyed())
        .subscribe(() => store.incrementCount());
    },
    onDestroy(store) {
      console.log('count on destroy:', store.count());
    },
  }),

  withLogger('CountStore'),
);
