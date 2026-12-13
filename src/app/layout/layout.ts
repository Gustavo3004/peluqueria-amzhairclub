import { Component } from '@angular/core';
import { Footer } from './footer/footer';
import { Menu } from './menu/menu';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [Footer, Menu, RouterOutlet],
  selector: 'app-layout',
  styleUrl: './layout.css',
  templateUrl: './layout.html',
})
export class Layout {}
