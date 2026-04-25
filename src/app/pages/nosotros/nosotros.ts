import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { SITE_DATA } from '../../core/site-data';

@Component({
  selector: 'app-nosotros',
  imports: [CommonModule],
  templateUrl: './nosotros.html',
  styleUrl: './nosotros.css'
})
export class Nosotros {
  site = SITE_DATA;
}