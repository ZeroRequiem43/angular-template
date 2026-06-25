import { Component, inject, OnInit } from '@angular/core';
import { CartItem, CartStore } from '../../../../store/cart.store';


@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss',
  providers: [CartStore],
  standalone: false,
})
export class CartComponent implements OnInit {
  protected readonly cartStore = inject(CartStore);

  ngOnInit(): void {
    const initialItems: CartItem[] = [
      { key: 'prod-1', title: 'Беспроводные наушники', price: 5000, quantity: 1 },
      { key: 'prod-2', title: 'Механическая клавиатура', price: 8000, quantity: 1 },
      { key: 'prod-3', title: 'Коврик для мыши', price: 1200, quantity: 0 },
      { key: 'prod-4', title: 'Игровая мышь', price: 4500, quantity: 1 },
    ];

    initialItems.forEach((item) => this.cartStore.addToCart(item));
  }

  protected onQuantityChange(event: Event, itemKey: string): void {
    const inputElement = event.target as HTMLInputElement;
    const newQuantity = parseInt(inputElement.value, 10);

    if (!isNaN(newQuantity) && newQuantity >= 0) {
      this.cartStore.updateQuantity(itemKey, newQuantity);
    }
  }

  protected onMarkUnavailable(): void {
    this.cartStore.markUnavailable();
  }

  protected onApplyDiscount(): void {
    this.cartStore.applySeasonalDiscount(10);
  }

  protected onClearUnavailable(): void {
    this.cartStore.removeOutOfStock();
  }
}
