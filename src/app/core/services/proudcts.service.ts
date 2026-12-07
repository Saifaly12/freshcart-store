import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Service()
export class ProudctsService {
  private readonly httpClient = inject(HttpClient);

  getAllProducts(page: number = 1): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/api/v1/products?page=${page}`);
  }

  addReview(proudctId: string, data: object): Observable<any> {
    return this.httpClient.post(
      environment.baseUrl + `/api/v1/products/${proudctId}/reviews`,
      data,
    );
  }

  searchProducts(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/api/v1/products?limit=100`);
  }

  getspecificProducts(proudctId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/api/v1/products/${proudctId}`);
  }
}
