import { Component, inject, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OrdersService } from '../../core/services/orders.service';
import { AuthService } from '../../core/autth/services/auth.service';
import { SectionTitleComponent } from '../home/components/proudct/components/section-title/section-title.component';

interface OrderProduct {
  _id: string;
  title: string;
  imageCover: string;
}

interface OrderItem {
  count: number;
  _id: string;
  product: OrderProduct;
  price: number;
}

interface Order {
  _id: string;
  id: number;
  cartItems: OrderItem[];
  shippingAddress: { phone: string; city: string; details: string; postalCode?: string };
  taxPrice: number;
  shippingPrice: number;
  totalOrderPrice: number;
  paymentMethodType: string;
  isPaid: boolean;
  isDelivered: boolean;
  createdAt: Date;
}

@Component({
  imports: [DatePipe, RouterLink, SectionTitleComponent],
  selector: 'app-orders',
  styleUrl: './orders.component.css',
  templateUrl: './orders.component.html',
})
export class OrdersComponent implements OnInit {
  private readonly ordersService = inject(OrdersService);
  private readonly authService = inject(AuthService);

  ordersList = signal<Order[]>([]);

  ngOnInit(): void {
    this.getOrdersData();
  }

  getOrdersData(): void {
    const userId = this.authService.getUserId();
    if (!userId) {
      return;
    }
    this.ordersService.getUserOrders(userId).subscribe({
      next: (res) => {
        this.ordersList.set(res);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
