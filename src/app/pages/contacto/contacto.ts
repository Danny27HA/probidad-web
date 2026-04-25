import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { SITE_DATA } from '../../core/site-data';

@Component({
  selector: 'app-contacto',
  imports: [CommonModule],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css'
})
export class Contacto {
  site = SITE_DATA;

  get whatsappUrl(): string {
    return `https://wa.me/${this.site.contact.whatsappNumber}?text=${encodeURIComponent(this.site.contact.whatsappMessage)}`;
  }

  get emailUrl(): string {
    return `mailto:${this.site.contact.email}`;
  }
}