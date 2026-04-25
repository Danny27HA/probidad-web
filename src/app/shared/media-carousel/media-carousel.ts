import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

type MediaItem = {
  type: string;
  src: string;
  title: string;
  description: string;
};

@Component({
  selector: 'app-media-carousel',
  imports: [CommonModule],
  templateUrl: './media-carousel.html',
  styleUrl: './media-carousel.css',
})
export class MediaCarousel {
  @Input() items: readonly MediaItem[] = [];
  currentIndex = 0;

  get currentItem(): MediaItem | undefined {
    return this.items[this.currentIndex];
  }

  next(): void {
    this.currentIndex = (this.currentIndex + 1) % this.items.length;
  }

  prev(): void {
    this.currentIndex = (this.currentIndex - 1 + this.items.length) % this.items.length;
  }

  goTo(index: number): void {
    this.currentIndex = index;
  }
}
