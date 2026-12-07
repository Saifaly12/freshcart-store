import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CategoriesService } from '../../../../core/services/categories.service';
import { Category } from '../../../../core/models/category.interface';

@Component({
  imports: [],
  selector: 'app-category-details',
  styleUrl: './category-details.component.css',
  templateUrl: './category-details.component.html',
})
export class CategoryDetailsComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly categoriesService = inject(CategoriesService);

  categoryDetails = signal<Category>({} as Category);

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe({
      next: (param) => {
        this.getCategoryDetails(param.get('id')!);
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
