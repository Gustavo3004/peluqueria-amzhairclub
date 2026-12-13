import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UsuarioService } from '../../services/usuario.service';
import { Usuario } from '../../models/usuario.model';

@Component({
  imports: [FormsModule],
  selector: 'app-usuarios',
  styleUrl: './usuarios.css',
  templateUrl: './usuarios.html',
})
export class Usuarios implements OnInit {
  private usuarioService = inject(UsuarioService);

  // ROLE_ADMIN = id 1, ROLE_RECEPCION = id 2 (creados por el seeder del backend)
  usuarios = signal<Usuario[]>([]);
  cargando = signal(false);
  editandoId = signal<number | null>(null);

  dni = signal('');
  nombres = signal('');
  apellidos = signal('');
  telefono = signal('');
  correo = signal('');
  password = signal('');
  rolId = signal<number>(2);

  mensaje = signal<{ tipo: 'success' | 'danger'; texto: string } | null>(null);

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.cargando.set(true);
    this.usuarioService.listar().subscribe({
      next: (data) => { this.usuarios.set(data); this.cargando.set(false); },
      error: () => { this.mostrarMensaje('danger', 'No se pudo conectar con el backend (localhost:8080).'); this.cargando.set(false); },
    });
  }

  guardar(evento: Event): void {
    evento.preventDefault();
    const id = this.editandoId();
    if (!this.dni().trim() || !this.nombres().trim() || !this.apellidos().trim() || !this.correo().trim()) {
      this.mostrarMensaje('danger', 'Completa los campos obligatorios.');
      return;
    }
    if (!id && !this.password().trim()) {
      this.mostrarMensaje('danger', 'La contraseña es obligatoria para un usuario nuevo.');
      return;
    }

    const payload: Usuario = {
      dni: this.dni(),
      nombres: this.nombres(),
      apellidos: this.apellidos(),
      telefono: this.telefono(),
      correo: this.correo(),
      rolId: Number(this.rolId()),
      ...(this.password().trim() ? { password: this.password() } : {}),
    };

    const accion = id ? this.usuarioService.actualizar(id, payload) : this.usuarioService.crear(payload);
    accion.subscribe({
      next: () => {
        this.mostrarMensaje('success', id ? 'Usuario actualizado.' : 'Usuario registrado.');
        this.limpiarFormulario();
        this.cargarDatos();
      },
      error: (error) => this.mostrarMensaje('danger', error.error?.error || error.error?.message || 'Ocurrió un error al guardar.'),
    });
  }

  editar(usuario: Usuario): void {
    this.editandoId.set(usuario.id!);
    this.dni.set(usuario.dni);
    this.nombres.set(usuario.nombres);
    this.apellidos.set(usuario.apellidos);
    this.telefono.set(usuario.telefono);
    this.correo.set(usuario.correo);
    this.password.set('');
    this.rolId.set(usuario.rolId);
  }

  cambiarEstado(usuario: Usuario): void {
    this.usuarioService.cambiarEstado(usuario.id!, !usuario.activo).subscribe({
      next: () => { this.mostrarMensaje('success', 'Estado actualizado.'); this.cargarDatos(); },
      error: () => this.mostrarMensaje('danger', 'No se pudo cambiar el estado.'),
    });
  }

  limpiarFormulario(): void {
    this.editandoId.set(null);
    this.dni.set('');
    this.nombres.set('');
    this.apellidos.set('');
    this.telefono.set('');
    this.correo.set('');
    this.password.set('');
    this.rolId.set(2);
  }

  private mostrarMensaje(tipo: 'success' | 'danger', texto: string): void {
    this.mensaje.set({ tipo, texto });
    setTimeout(() => this.mensaje.set(null), 4000);
  }
}
