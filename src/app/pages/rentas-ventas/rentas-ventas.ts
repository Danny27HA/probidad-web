import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { SITE_DATA } from '../../core/site-data';

@Component({
  selector: 'app-rentas-ventas',
  imports: [CommonModule],
  templateUrl: './rentas-ventas.html',
  styleUrl: './rentas-ventas.css'
})
export class RentasVentas {
  site = SITE_DATA;

  get whatsappUrl(): string {
    return `https://wa.me/${this.site.contact.whatsappNumber}?text=${encodeURIComponent(this.site.contact.whatsappMessage)}`;
  }

  asStringArray(points: readonly string[]): readonly string[] {
    return points;
  }
}