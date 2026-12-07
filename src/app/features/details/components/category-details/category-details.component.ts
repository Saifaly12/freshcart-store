import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CategoriesService } from '../../../../core/services/categories.service';
import { Category } from '../../../../core/models/category.interface';
import { Proudct } from '../../../../core/models/proudct.interface';
import { CardComponent } from '../../../../shared/ui/card/card.component';

@Component({
  imports: [CardComponent],
  selector: 'app-category-details',
  styleUrl: './category-details.component.css',
  templateUrl: './category-details.component.html',
})
export class CategoryDetailsComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly categoriesService = inject(CategoriesService);

  categoryDetails = signal<Category>({} as Category);
  proudctList = signal<Proudct[]>([]);

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe({
      next: (param) => {
        this.getCategoryDetails(param.get('id')!);
        this.getCategoryProducts(param.get('id')!);
      },
    });
  }

  getCategoryProducts(id: string): void {
    this.categoriesService.getProductsByCategory(id).subscribe({
      next: (res) => {
        this.proudctList.set(res.data ?? []);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  getCategoryDetails(id: string): void {
    this.categoriesService.getspecificCategory(id).subscribe({
      next: (res) => {
        this.categoryDetails.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
