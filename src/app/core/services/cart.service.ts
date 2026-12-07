import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Service()
export class CartService {
  private readonly httpClient = inject(HttpClient);

  cartCount = signal<number>(0);

  private returnUrl(): string {
    return typeof window !== 'undefined' ? window.location.origin : environment.url;
  }

  CreateCashOrder(cartId: string, data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `/api/v2/orders/${cartId}`, data);
  }
  CreateVisaOrder(cartId: string, data: object): Observable<any> {
    return this.httpClient.post(
      environment.baseUrl + `/api/v1/orders/checkout-session/${cartId}?url=${this.returnUrl()}`,
      data,
    );
  }

  GetLoggedUserCart(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/api/v2/cart`);
  }
  RemoveProductFromCart(id: string): Observable<any> {
    return this.httpClient.delete(environment.baseUrl + `/api/v2/cart/${id}`);
  }
  UpdateCartProductQuantity(id: string, count: number): Observable<any> {
    return this.httpClient.put(environment.baseUrl + `/api/v2/cart/${id}`, {
      count: count,
    });
  }

  addProductToCart(prodId: string): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `/api/v2/cart`, {
      productId: prodId,
    });
  }

  ClearUserCart(): Observable<any> {
    return this.httpClient.delete(environment.baseUrl + `/api/v2/cart`);
  }
}
