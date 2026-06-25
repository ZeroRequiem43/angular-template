import { computed } from '@angular/core';
import { patchState, signalStore, type, withComputed, withMethods } from '@ngrx/signals';
import { addEntity, entityConfig, removeEntities, updateAllEntities, updateEntities, updateEntity, withEntities } from '@ngrx/signals/entities';


export interface CartItem {
  key: string;
  title: string;
  price: number;
  quantity: number;
}

export interface CartItemUI extends CartItem {
  inStock: boolean;
}

const cartConfig = entityConfig({
  entity: type<CartItem>(),
  collection: 'cart',
  selectId: (item) => item.key,
});

export const CartStore = signalStore(
  withEntities(cartConfig),

  withComputed((store) => ({
    cartList: computed<CartItemUI[]>(() =>
      store.cartEntities().map((item) => ({
        ...item,
        inStock: item.quantity > 0,
      })),
    ),
  })),

  withMethods((store) => ({
    addToCart(item: CartItem): void {
      patchState(store, addEntity(item, cartConfig));
    },

    updateQuantity(itemKey: string, quantity: number): void {
      patchState(store, updateEntity({ id: itemKey, changes: { quantity } }, cartConfig));
    },

    removeOutOfStock(): void {
      patchState(
        store,
        removeEntities((item) => item.quantity <= 0, cartConfig),
      );
    },

    markUnavailable(): void {
      const prefix = '[НЕТ НА СКЛАДЕ] ';

      patchState(
        store,
        updateEntities({
          predicate: (item) => item.quantity === 0 && !item.title.startsWith(prefix),
          changes: (item) => ({ title: `${prefix}${item.title}` })
        }, cartConfig)
      );
    },

    applySeasonalDiscount(discountPercent: number): void {
      patchState(
        store,
        updateAllEntities(
          (item) => ({ price: item.price * (1 - discountPercent / 100) }),
          cartConfig,
        ),
      );
    },
  })),
);
