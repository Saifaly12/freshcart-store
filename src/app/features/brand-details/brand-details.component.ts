import { Component, inject, OnInit, signal } from '@angular/core';
import { BrandsService } from '../../core/services/brands.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CardComponent } from '../../shared/ui/card/card.component';
import { Brand } from '../../core/models/brand.interface';
import { ProudctsService } from '../../core/services/proudcts.service';
import { Proudct } from '../../core/models/proudct.interface';

@Component({
  imports: [CardComponent, RouterLink],
  selector: 'app-brand-details',
  styleUrl: './brand-details.component.css',
  templateUrl: './brand-details.component.html',
})
export class BrandDetailsComponent implements OnInit {
  private readonly brandsService = inject(BrandsService);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly proudctsService = inject(ProudctsService);

  brandList = signal<Brand | null>(null);
  proudctList = signal<Proudct[]>([]);
  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe({
      next: (res) => {
        const id = res.get('id')!;
        this.getBrand(id);
        this.getBrandProducts(id);
      },
    });
  }

  getBrand(id: string): void {
    this.brandsService.GetSpecificBrand(id).subscribe({
      next: (res) => {
        this.brandList.set(res.data);
      },
    });
  }

  getBrandProducts(id: string): void {
    this.brandsService.getProductsByBrand(id).subscribe({
      next: (res) => {
        this.proudctList.set(res.data);
      },
    });
  }
}
