import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-reservas',
  styleUrl: './reservas.css',
  templateUrl: './reservas.html',
})
export class Reservas {
  protected readonly reservaConfirmada = signal(false);

  onReservar(evento: Event): void {
    evento.preventDefault();
    this.reservaConfirmada.set(true);
    // Nota: por ahora la reserva solo se confirma de forma visual.
    // Aquí se conectaría más adelante con un backend o servicio para guardar la reserva.
  }

  nuevaReserva(): void {
    this.reservaConfirmada.set(false);
  }
}
