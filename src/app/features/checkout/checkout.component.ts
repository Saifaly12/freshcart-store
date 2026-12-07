import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-checkout',
  styleUrl: './checkout.component.css',
  templateUrl: './checkout.component.html',
})
export class CheckoutComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  private readonly cartService = inject(CartService);

  checkOut: FormGroup = this.fb.group({
    shippingAddress: this.fb.group({
      details: ['', [Validators.required]],
      phone: ['', [Validators.required]],
      city: ['', [Validators.required]],
    }),
  });

  flag = signal<string>('cash');

  submitForm(): void {
    if (this.checkOut.valid) {
      if (this.flag() === 'cash') {
        this.cartService.CreateCashOrder(this.cartId(), this.checkOut.value).subscribe({
          next: (res) => {
            console.log(res);
            if (res.status === 'success') {
              this.cartService.cartCount.set(0);
              this.router.navigate(['/allorders']);
            }
          },
        });
      } else {
        this.cartService.CreateVisaOrder(this.cartId(), this.checkOut.value).subscribe({
          next: (res) => {
            console.log(res);

            if (res.status === 'success') {
              window.open(res.session.url, '_self');
            }
          },
        });
      }
    }
  }
  changePayment(method: string): void {
    this.flag.set(method);
  }
  cartId = signal<string>('');
  ngOnInit(): void {
    this.getCartId();
  }

  getCartId(): void {
    this.activatedRoute.paramMap.subscribe({
      next: (res) => {
        this.cartId.set(res.get('id')!);
      },
    });
  }
}
