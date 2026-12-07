import { Component, inject, OnInit, signal } from '@angular/core';
import { SectionTitleComponent } from '../proudct/components/section-title/section-title.component';
import { CategoriesService } from '../../../../core/services/categories.service';
import { Proudct } from '../../../../core/models/proudct.interface';
import { Category } from '../../../../core/models/category.interface';
import { RouterLink } from '@angular/router';

@Component({
  imports: [SectionTitleComponent, RouterLink],
  selector: 'app-category-home',
  styleUrl: './category-home.component.css',
  templateUrl: './category-home.component.html',
})
export class CategoryHomeComponent implements OnInit {
  private readonly categoriesService = inject(CategoriesService);

  CategoriesList = signal<Category[]>([]);

  ngOnInit(): void {
    this.getCategoriesData();
  }

  getCategoriesData(): void {
    this.categoriesService.getAllCategories().subscribe({
      next: (res) => {
        this.CategoriesList.set(res.data);
      },
      error: (err) => {
        console.log(err, 'cat');
      },
    });
  }
}
