import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProudctsService } from '../../core/services/proudcts.service';
import { Proudct } from '../../core/models/proudct.interface';
import { CardComponent } from '../../shared/ui/card/card.component';
import { SectionTitleComponent } from '../home/components/proudct/components/section-title/section-title.component';

@Component({
  imports: [RouterLink, CardComponent, SectionTitleComponent],
  selector: 'app-search',
  styleUrl: './search.component.css',
  templateUrl: './search.component.html',
})
export class SearchComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly proudctsService = inject(ProudctsService);

  allProudcts = signal<Proudct[]>([]);
  results = signal<Proudct[]>([]);
  query = signal<string>('');

  ngOnInit(): void {
    this.activatedRoute.queryParamMap.subscribe({
      next: (params) => {
        this.query.set(params.get('q') ?? '');
        if (this.allProudcts().length === 0) {
          this.getProudctsData();
        } else {
          this.filterResults();
        }
      },
    });
  }

  getProudctsData(): void {
    this.proudctsService.searchProducts().subscribe({
      next: (res) => {
        this.allProudcts.set(res.data);
        this.filterResults();
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  filterResults(): void {
    const term = this.query().trim().toLowerCase();
    if (!term) {
      this.results.set([]);
      return;
    }
    this.results.set(
      this.allProudcts().filter(
        (proudct) =>
          proudct.title.toLowerCase().includes(term) ||
          proudct.description.toLowerCase().includes(term) ||
          proudct.category.name.toLowerCase().includes(term) ||
          proudct.brand.name.toLowerCase().includes(term),
      ),
    );
  }
}
