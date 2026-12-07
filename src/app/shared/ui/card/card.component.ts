import { Proudct } from './../../../core/models/proudct.interface';
import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../../core/services/cart.service';
import { WishlistService } from '../../../core/services/wishlist.service';

@Component({
  imports: [RouterLink],
  selector: 'app-card',
  styleUrl: './card.component.css',
  templateUrl: './card.component.html',
})
export class CardComponent {
  proudct = input.required<Proudct>();
  private readonly cartService = inject(CartService);
  private readonly wishlistService = inject(WishlistService);
  private readonly toastrService = inject(ToastrService);

  addToWishlist(id: string): void {
    if (localStorage.getItem('freshToken')) {
      this.wishlistService.addProductToWishlist(id).subscribe({
        next: (res) => {
          if (res.status === 'success') {
            this.toastrService.success(res.message, 'FreshCart', {
              progressBar: true,
              closeButton: true,
            });
          }
        },
      });
    } else {
      this.toastrService.warning('Login First', 'FreshCart', {
        progressBar: true,
        closeButton: true,
      });
    }
  }

  addToCart(id: string): void {
    if (localStorage.getItem('freshToken')) {
      this.cartService.addProductToCart(id).subscribe({
        next: (res) => {
          if (res.status === 'success') {
            this.cartService.cartCount.set(res.numOfCartItems);
            this.toastrService.success(res.message, 'FreshCart', {
              progressBar: true,
              closeButton: true,
            });
          }
        },
      });
    } else {
      this.toastrService.warning('Login First', 'FreshCart', {
        progressBar: true,
        closeButton: true,
      });
    }
  }
}
