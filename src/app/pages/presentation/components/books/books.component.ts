import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl } from '@angular/forms';
import { BooksStore } from '../../../../store/books.store';

@Component({
  selector: 'app-books',
  templateUrl: './books.component.html',
  styleUrl: './books.component.scss',
  providers: [BooksStore],
  standalone: false,
})
export class BooksComponent implements OnInit {
  protected readonly booksStore = inject(BooksStore);

  protected readonly manualControl = new FormControl('', { nonNullable: true });
  protected readonly signalControl = new FormControl('', { nonNullable: true });
  protected readonly streamControl = new FormControl('', { nonNullable: true });

  protected readonly searchSignal = signal<string>('');

  ngOnInit(): void {
    // Передаём Signal как ссылку в rxMethod.
    // Метод сам подпишется на него и будет реагировать на любые изменения searchSignal.
    this.booksStore.search(this.searchSignal);

    // Передаём Observable напрямую.
    // Стрим изменений значения формы скармливается методу без ручных подписок.
    this.booksStore.search(this.streamControl.valueChanges);
  }

  // Передача сырого текста
  protected onManualSearch(): void {
    const textValue = this.manualControl.value;
    this.booksStore.search(textValue);
  }

  // Вспомогательный метод для обновления сигнала
  protected onSignalSearchUpdate(): void {
    this.searchSignal.set(this.signalControl.value);
  }
}
