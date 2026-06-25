import { debounceTime, delay, distinctUntilChanged, EMPTY, of, switchMap, tap } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';


export interface Book {
  id: string;
  title: string;
  author: string;
}

const MOCK_BOOKS: Book[] = [
  { id: '1', title: 'Преступление и наказание', author: 'Фёдор Достоевский' },
  { id: '2', title: 'Война и мир', author: 'Лев Толстой' },
  { id: '3', title: 'Мастер и Маргарита', author: 'Михаил Булгаков' },
  { id: '4', title: 'Отцы и дети', author: 'Иван Тургенев' },
  { id: '5', title: 'Мёртвые души', author: 'Николай Гоголь' },
  { id: '6', title: 'Евгений Онегин', author: 'Александр Пушкин' },
  { id: '7', title: 'Собачье сердце', author: 'Михаил Булгаков' },
  { id: '8', title: 'Братья Карамазовы', author: 'Фёдор Достоевский' },
  { id: '9', title: 'Анна Каренина', author: 'Лев Толстой' },
  { id: '10', title: 'Герой нашего времени', author: 'Михаил Лермонтов' },
];

export const BooksStore = signalStore(
  withState({
    query: '',
    results: MOCK_BOOKS,
    isLoading: false,
  }),

  withMethods((store) => {
    return {
      search: rxMethod<string>((query$) =>
        query$.pipe(
          debounceTime(300),
          distinctUntilChanged(),
          tap((query) => patchState(store, { query, isLoading: true })),
          switchMap((query) => {
            const cleanQuery = query.trim().toLowerCase();

            const filtered = MOCK_BOOKS.filter(
              (book) =>
                book.title.toLowerCase().includes(cleanQuery) ||
                book.author.toLowerCase().includes(cleanQuery),
            );

            return of(filtered).pipe(
              delay(400),
              tap({
                next: (results) => patchState(store, { results, isLoading: false }),
                error: (err) => console.error('Ошибка внутри потока:', err),
              }),
              catchError(() => {
                patchState(store, { isLoading: false });
                return EMPTY;
              }),
            );
          }),
        ),
      ),
    };
  }),
);
