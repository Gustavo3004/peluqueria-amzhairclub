import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-registro',
  styleUrl: './registro.css',
  templateUrl: './registro.html',
})
export class Registro {
  protected readonly registroEnviado = signal(false);

  onRegistrar(evento: Event): void {
    evento.preventDefault();
    this.registroEnviado.set(true);
    // Nota: por ahora el registro solo se confirma de forma visual.
    // Aqui se conectaria mas adelante con el backend (Node.js + MySQL).
  }
}
