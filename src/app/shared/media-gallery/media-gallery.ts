import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

type MediaItem = {
  type: string;
  src: string;
  title: string;
  description: string;
};

@Component({
  selector: 'app-media-gallery',
  imports: [CommonModule],
  templateUrl: './media-gallery.html',
  styleUrl: './media-gallery.css',
})
export class MediaGallery {
  @Input() items: readonly MediaItem[] = [];
}
