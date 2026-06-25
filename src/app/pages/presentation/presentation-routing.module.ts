import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BooksComponent } from '@pages/presentation/components/books/books.component';
import { CartComponent } from '@pages/presentation/components/cart/cart.component';
import { CountComponent } from '@pages/presentation/components/count/count.component';
import { TodosComponent } from '@pages/presentation/components/todos/todos.component';
import { PresentationComponent } from '@pages/presentation/presentation.component';
import { CountStore } from '../../store/count.store';


const routes: Routes = [
  {
    path: '',
    component: PresentationComponent,
    // providers: [CountStore],
    children: [
      {
        path: 'todo',
        component: TodosComponent,
      },
      {
        path: 'count',
        component: CountComponent,
      },
      {
        path: 'books',
        component: BooksComponent,
      },
      {
        path: 'cart',
        component: CartComponent,
      },
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'todo',
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PresentationRoutingModule {}
