import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatTabLink, MatTabNav, MatTabNavPanel } from '@angular/material/tabs';
import { CountComponent } from '@pages/presentation/components/count/count.component';
import { TodosComponent } from '@pages/presentation/components/todos/todos.component';
import { PresentationRoutingModule } from '@pages/presentation/presentation-routing.module';
import { PresentationComponent } from '@pages/presentation/presentation.component';
import { BooksComponent } from '@pages/presentation/components/books/books.component';
import { CartComponent } from '@pages/presentation/components/cart/cart.component';
import { CountStore } from '../../store/count.store';


@NgModule({
  declarations: [PresentationComponent, TodosComponent, CountComponent, BooksComponent, CartComponent],
  imports: [
    CommonModule,
    PresentationRoutingModule,
    ReactiveFormsModule,
    MatCheckbox,
    MatTabLink,
    MatTabNav,
    MatTabNavPanel,
    MatButton,
  ],
  providers: [CountStore]
})
export class PresentationModule {}
