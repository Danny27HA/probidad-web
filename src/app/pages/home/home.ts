import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_DATA } from '../../core/site-data';
import { RevealOnScroll } from '../../shared/reveal-on-scroll';
import { MediaGallery } from '../../shared/media-gallery/media-gallery';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink, RevealOnScroll, MediaGallery],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  site = SITE_DATA;

  get whatsappUrl(): string {
    return `https://wa.me/${this.site.contact.whatsappNumber}?text=${encodeURIComponent(this.site.contact.whatsappMessage)}`;
  }
}
