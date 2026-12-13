import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);

  correo = signal('');
  password = signal('');
  errorMsg = signal<string | null>(null);
  loading = signal(false);

  onCorreoChange(valor: string): void {
    this.correo.set(valor);
  }

  onPasswordChange(valor: string): void {
    this.password.set(valor);
  }

  onSubmit(evento: Event): void {
    evento.preventDefault();
    this.errorMsg.set(null);

    if (!this.correo().trim() || !this.password().trim()) {
      this.errorMsg.set('Ingresa tu correo y tu contraseña.');
      return;
    }

    this.loading.set(true);
    this.authService.login({ correo: this.correo(), password: this.password() }).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/intranet']);
      },
      error: (error) => {
        this.loading.set(false);
        this.errorMsg.set(
          error.status === 0
            ? 'No se pudo conectar con el servidor. Verifica que el backend esté corriendo en localhost:8080.'
            : (error.error?.error || error.error?.message || 'Correo o contraseña incorrectos.')
        );
      },
    });
  }
}
