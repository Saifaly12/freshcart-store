import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Service()
export class BrandsService {
  private readonly httpClient = inject(HttpClient);

  getAllBrands(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/api/v1/brands`);
  }

  GetSpecificBrand(brandId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/api/v1/brands/${brandId}`);
  }

  getProductsByBrand(brandId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/api/v1/products?brand=${brandId}`);
  }
}
