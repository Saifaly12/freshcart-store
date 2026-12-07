import { Component, inject, OnInit, signal } from '@angular/core';
import { SectionTitleComponent } from './components/section-title/section-title.component';
import { ProudctsService } from '../../../../core/services/proudcts.service';
import { Proudct } from '../../../../core/models/proudct.interface';
import { RouterLink } from '@angular/router';
import { CardComponent } from '../../../../shared/ui/card/card.component';

@Component({
  imports: [SectionTitleComponent, CardComponent],
  selector: 'app-proudct',
  styleUrl: './proudct.component.css',
  templateUrl: './proudct.component.html',
})
export class ProudctComponent implements OnInit {
  private readonly proudctsService = inject(ProudctsService);

  proudctList = signal<Proudct[]>([]);

  ngOnInit(): void {
    this.getProudctData();
  }

  getProudctData(): void {
    this.proudctsService.getAllProducts().subscribe({
      next: (res) => {
        this.proudctList.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
