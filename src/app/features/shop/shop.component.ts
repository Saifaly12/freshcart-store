import { Component, inject, OnInit, signal } from '@angular/core';
import { ProudctsService } from '../../core/services/proudcts.service';
import { Proudct } from '../../core/models/proudct.interface';
import { SectionTitleComponent } from '../home/components/proudct/components/section-title/section-title.component';
import { CardComponent } from '../../shared/ui/card/card.component';
import { NgxPaginationModule } from 'ngx-pagination'; // <-- import the module

@Component({
  imports: [SectionTitleComponent, CardComponent, NgxPaginationModule],
  selector: 'app-shop',
  styleUrl: './shop.component.css',
  templateUrl: './shop.component.html',
})
export class ShopComponent implements OnInit {
  private readonly proudctsService = inject(ProudctsService);

  pageSize = signal<number>(40);
  cp = signal<number>(1);
  total = signal<number>(0);

  proudctList = signal<Proudct[]>([]);

  ngOnInit(): void {
    this.getProudctsData();
  }

  getProudctsData(): void {
    this.proudctsService.getAllProducts().subscribe({
      next: (res) => {
        console.log(res);
        this.proudctList.set(res.data);

        this.pageSize.set(res.metadata.limit);
        this.cp.set(res.metadata.currentPage);
        this.total.set(res.results);
      },
    });
  }

  onPageChange(page: number): void {
    this.proudctsService.getAllProducts(page).subscribe({
      next: (res) => {
        console.log(res);
        this.proudctList.set(res.data);

        this.pageSize.set(res.metadata.limit);
        this.cp.set(res.metadata.currentPage);
        this.total.set(res.results);
      },
    });
  }
}
