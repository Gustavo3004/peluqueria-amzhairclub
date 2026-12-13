import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProveedorService } from '../../services/proveedor.service';
import { Proveedor } from '../../models/proveedor.model';

@Component({
  imports: [FormsModule],
  selector: 'app-proveedores',
  styleUrl: './proveedores.css',
  templateUrl: './proveedores.html',
})
export class Proveedores implements OnInit {
  private proveedorService = inject(ProveedorService);

  proveedores = signal<Proveedor[]>([]);
  cargando = signal(false);
  editandoId = signal<number | null>(null);

  nombre = signal('');
  contacto = signal('');
  telefono = signal('');
  email = signal('');

  mensaje = signal<{ tipo: 'success' | 'danger'; texto: string } | null>(null);

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.cargando.set(true);
    this.proveedorService.listar().subscribe({
      next: (data) => { this.proveedores.set(data); this.cargando.set(false); },
      error: () => { this.mostrarMensaje('danger', 'No se pudo conectar con el backend (localhost:8080).'); this.cargando.set(false); },
    });
  }

  guardar(evento: Event): void {
    evento.preventDefault();
    if (!this.nombre().trim() || !this.contacto().trim() || !this.telefono().trim()) {
      this.mostrarMensaje('danger', 'Completa los campos obligatorios.');
      return;
    }

    const payload: Proveedor = {
      nombre: this.nombre(),
      contacto: this.contacto(),
      telefono: this.telefono(),
      email: this.email(),
    };

    const id = this.editandoId();
    const accion = id ? this.proveedorService.actualizar(id, payload) : this.proveedorService.crear(payload);

    accion.subscribe({
      next: () => {
        this.mostrarMensaje('success', id ? 'Proveedor actualizado.' : 'Proveedor registrado.');
        this.limpiarFormulario();
        this.cargarDatos();
      },
      error: (error) => this.mostrarMensaje('danger', error.error?.error || error.error?.message || 'Ocurrió un error al guardar.'),
    });
  }

  editar(proveedor: Proveedor): void {
    this.editandoId.set(proveedor.id!);
    this.nombre.set(proveedor.nombre);
    this.contacto.set(proveedor.contacto);
    this.telefono.set(proveedor.telefono);
    this.email.set(proveedor.email ?? '');
  }

  eliminar(id: number): void {
    if (!confirm('¿Eliminar este proveedor?')) return;
    this.proveedorService.eliminar(id).subscribe({
      next: () => { this.mostrarMensaje('success', 'Proveedor eliminado.'); this.cargarDatos(); },
      error: () => this.mostrarMensaje('danger', 'No se pudo eliminar el proveedor.'),
    });
  }

  limpiarFormulario(): void {
    this.editandoId.set(null);
    this.nombre.set('');
    this.contacto.set('');
    this.telefono.set('');
    this.email.set('');
  }

  private mostrarMensaje(tipo: 'success' | 'danger', texto: string): void {
    this.mensaje.set({ tipo, texto });
    setTimeout(() => this.mensaje.set(null), 4000);
  }
}
