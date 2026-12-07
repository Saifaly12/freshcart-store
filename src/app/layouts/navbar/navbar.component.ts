import { Component, computed, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/autth/services/auth.service';
import { isPlatformBrowser } from '@angular/common';
import { Cart } from '../../features/cart/models/cart.interface';
import { CartService } from '../../core/services/cart.service';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-navbar',
  styleUrl: './navbar.component.css',
  templateUrl: './navbar.component.html',
})
export class NavbarComponent implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly pLATFORM_ID = inject(PLATFORM_ID);
  private readonly cartService = inject(CartService);
  private readonly router = inject(Router);

  logged = computed(() => this.authService.isLogged());
  count = computed(() => this.cartService.cartCount());

  ngOnInit(): void {
    if (isPlatformBrowser(this.pLATFORM_ID)) {
      if (localStorage.getItem('freshToken')) {
        this.getCartCount();
        this.authService.isLogged.set(true);
      }
    }
  }

  getCartCount(): void {
    this.cartService.GetLoggedUserCart().subscribe({
      next: (res) => {
        this.cartService.cartCount.set(res.numOfCartItems);
      },
    });
  }

  logOut(): void {
    this.authService.signOut();
  }

  search(event: Event, term: string): void {
    event.preventDefault();
    const query = term.trim();
    if (!query) {
      return;
    }
    this.router.navigate(['/search'], { queryParams: { q: query } });
  }
}
