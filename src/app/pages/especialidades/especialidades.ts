import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { SITE_DATA } from '../../core/site-data';
import { MediaCarousel } from '../../shared/media-carousel/media-carousel';

@Component({
  selector: 'app-especialidades',
  imports: [CommonModule, MediaCarousel],
  templateUrl: './especialidades.html',
  styleUrl: './especialidades.css',
})
export class Especialidades {
  site = SITE_DATA;

  get whatsappUrl(): string {
    return `https://wa.me/${this.site.contact.whatsappNumber}?text=${encodeURIComponent(this.site.contact.whatsappMessage)}`;
  }

  asStringArray(points: readonly string[]): readonly string[] {
    return points;
  }
}
