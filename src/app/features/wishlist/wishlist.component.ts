import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WishlistService } from '../../core/services/wishlist.service';
import { Proudct } from '../../core/models/proudct.interface';
import { CardComponent } from '../../shared/ui/card/card.component';
import { SectionTitleComponent } from '../home/components/proudct/components/section-title/section-title.component';
import { ToastrService } from 'ngx-toastr';

@Component({
  imports: [RouterLink, CardComponent, SectionTitleComponent],
  selector: 'app-wishlist',
  styleUrl: './wishlist.component.css',
  templateUrl: './wishlist.component.html',
})
export class WishlistComponent implements OnInit {
  private readonly wishlistService = inject(WishlistService);
  private readonly toastrService = inject(ToastrService);

  wishlistList = signal<Proudct[]>([]);

  ngOnInit(): void {
    this.getWishlistData();
  }

  getWishlistData(): void {
    this.wishlistService.getLoggedUserWishlist().subscribe({
      next: (res) => {
        this.wishlistList.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  removeItem(productId: string): void {
    this.wishlistService.removeProductFromWishlist(productId).subscribe({
      next: (res) => {
        this.toastrService.success(res.message, 'FreshCart', {
          progressBar: true,
          closeButton: true,
        });
        this.getWishlistData();
      },
    });
  }
}
