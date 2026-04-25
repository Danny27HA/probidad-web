import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SITE_DATA } from '../../core/site-data';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  site = SITE_DATA;
  isHidden = false;
  lastScrollTop = 0;
  menuOpen = false;

  @HostListener('window:scroll')
  onWindowScroll(): void {
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop || 0;

    if (currentScroll > this.lastScrollTop && currentScroll > 80) {
      this.isHidden = true;
    } else {
      this.isHidden = false;
    }

    this.lastScrollTop = Math.max(currentScroll, 0);
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  get whatsappUrl(): string {
    return `https://wa.me/${this.site.contact.whatsappNumber}?text=${encodeURIComponent(this.site.contact.whatsappMessage)}`;
  }
}