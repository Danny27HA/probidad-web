import { Component } from '@angular/core';
import { SITE_DATA } from '../../core/site-data';

@Component({
  selector: 'app-floating-contact',
  imports: [],
  templateUrl: './floating-contact.html',
  styleUrl: './floating-contact.css'
})
export class FloatingContact {
  site = SITE_DATA;

  get whatsappUrl(): string {
    return `https://wa.me/${this.site.contact.whatsappNumber}?text=${encodeURIComponent(this.site.contact.whatsappMessage)}`;
  }
}