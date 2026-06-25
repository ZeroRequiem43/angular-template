import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { Todo } from '@core/types/todo.types';
import { CountStore } from '../../../../store/count.store';
import { TodoStore } from '../../../../store/todo.store';


@Component({
  selector: 'app-todo',
  standalone: false,
  templateUrl: './todos.component.html',
  styleUrl: './todos.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [TodoStore],
})
export class TodosComponent {
  readonly todoStore = inject(TodoStore);
  readonly countStore = inject(CountStore);

  readonly todoControl = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.minLength(1)],
  });

  createTodo(): void {
    if (!this.todoControl.valid) return;

    const newTodo: Todo = {
      id: crypto.randomUUID(),
      todo: this.todoControl.value.trim(),
      completed: false,
    };

    this.todoStore.addTodo(newTodo);
    this.todoControl.reset();
  }
}
