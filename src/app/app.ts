import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Navbar } from './layout/navbar/navbar';
import { Footer } from './layout/footer/footer';
import { FloatingContact } from './layout/floating-contact/floating-contact';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Navbar,
    Footer,
    FloatingContact
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}