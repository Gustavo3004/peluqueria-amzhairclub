import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-contacto',
  styleUrl: './contacto.css',
  templateUrl: './contacto.html',
})
export class Contacto {
  protected readonly mensajeEnviado = signal(false);

  onEnviar(evento: Event): void {
    evento.preventDefault();
    this.mensajeEnviado.set(true);
  }
}
