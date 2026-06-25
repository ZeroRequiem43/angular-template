import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CountStore } from '../../../../store/count.store';

@Component({
  selector: 'app-tasks-component',
  standalone: false,
  templateUrl: './count.component.html',
  styleUrl: './count.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // providers: [CountStore],
})
export class CountComponent {
  readonly countStore = inject(CountStore);

  changeValue(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    this.countStore.changeValue(+selectElement.value);
  }
}
