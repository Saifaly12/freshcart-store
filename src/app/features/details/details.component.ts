import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DatePipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Proudct } from '../../core/models/proudct.interface';
import { ProudctsService } from '../../core/services/proudcts.service';
import { CartService } from '../../core/services/cart.service';
import { WishlistService } from '../../core/services/wishlist.service';
import { AuthService } from '../../core/autth/services/auth.service';

@Component({
  imports: [ReactiveFormsModule, DatePipe],
  selector: 'app-details',
  styleUrl: './details.component.css',
  templateUrl: './details.component.html',
})
export class DetailsComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly proudctsService = inject(ProudctsService);
  private readonly cartService = inject(CartService);
  private readonly wishlistService = inject(WishlistService);
  private readonly authService = inject(AuthService);
  private readonly toastrService = inject(ToastrService);

  proudctDetails = signal<Proudct>({} as Proudct);
  proudctId = signal<string>('');
  isLogged = signal<boolean>(false);

  reviewForm: FormGroup = new FormGroup({
    review: new FormControl('', [Validators.required, Validators.minLength(3)]),
    rating: new FormControl('5', [Validators.required]),
  });

  ngOnInit(): void {
    this.isLogged.set(!!this.authService.getUserId());
    this.activatedRoute.paramMap.subscribe({
      next: (param) => {
        const id = param.get('id')!;
        this.proudctId.set(id);
        this.getproudctDetails(id);
      },
    });
  }

  getproudctDetails(id: string): void {
    this.proudctsService.getspecificProducts(id).subscribe({
      next: (res) => {
        this.proudctDetails.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  addToCart(): void {
    if (!localStorage.getItem('freshToken')) {
      this.toastrService.warning('Login First', 'FreshCart', {
        progressBar: true,
        closeButton: true,
      });
      return;
    }
    this.cartService.addProductToCart(this.proudctId()).subscribe({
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
  }

  addToWishlist(): void {
    if (!localStorage.getItem('freshToken')) {
      this.toastrService.warning('Login First', 'FreshCart', {
        progressBar: true,
        closeButton: true,
      });
      return;
    }
    this.wishlistService.addProductToWishlist(this.proudctId()).subscribe({
      next: (res) => {
        if (res.status === 'success') {
          this.toastrService.success(res.message, 'FreshCart', {
            progressBar: true,
            closeButton: true,
          });
        }
      },
    });
  }

  submitReview(): void {
    if (!this.isLogged()) {
      this.toastrService.warning('Login First', 'FreshCart', {
        progressBar: true,
        closeButton: true,
      });
      return;
    }
    if (this.reviewForm.invalid) {
      this.reviewForm.markAllAsTouched();
      return;
    }
    const data = {
      review: this.reviewForm.value.review,
      rating: Number(this.reviewForm.value.rating),
    };
    this.proudctsService.addReview(this.proudctId(), data).subscribe({
      next: () => {
        this.toastrService.success('Review added', 'FreshCart', {
          progressBar: true,
          closeButton: true,
        });
        this.reviewForm.reset({ review: '', rating: '5' });
        this.getproudctDetails(this.proudctId());
      },
    });
  }
}
