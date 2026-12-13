import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [],
  selector: 'app-header-intranet',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  protected authService = inject(AuthService);

  onSalir(): void {
    this.authService.logout();
  }
}
