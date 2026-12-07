import { Component, inject, OnInit, signal } from '@angular/core';
import { CartService } from '../../core/services/cart.service';
import { Cart } from './models/cart.interface';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-cart',
  styleUrl: './cart.component.css',
  templateUrl: './cart.component.html',
})
export class CartComponent implements OnInit {
  private readonly cartService = inject(CartService);

  cartDetails = signal<Cart>({ products: [], totalCartPrice: 0 } as unknown as Cart);

  ngOnInit(): void {
    this.getCartData();
  }

  getCartData(): void {
    this.cartService.GetLoggedUserCart().subscribe({
      next: (res) => {
        this.cartDetails.set(res.data);
      },
    });
  }
  deleteItem(id: string): void {
    this.cartService.RemoveProductFromCart(id).subscribe({
      next: (res) => {
        this.cartService.cartCount.set(res.numOfCartItems);
        this.cartDetails.set(res.data);
      },
    });
  }

  updateCount(id: string, count: number): void {
    this.cartService.UpdateCartProductQuantity(id, count).subscribe({
      next: (res) => {
        this.cartDetails.set(res.data);
      },
    });
  }

  clearAllCart(): void {
    this.cartService.ClearUserCart().subscribe({
      next: (res) => {
        this.cartService.cartCount.set(res.numOfCartItems);
        this.cartDetails.set(res.data);
      },
    });
  }
}
