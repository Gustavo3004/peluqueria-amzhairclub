import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../header/header';
import { Sidebar } from '../sidebar/sidebar';

@Component({
  imports: [RouterOutlet, Header, Sidebar],
  selector: 'app-layout-intranet',
  styleUrl: './layout-intranet.css',
  templateUrl: './layout-intranet.html',
})
export class LayoutIntranet {}
