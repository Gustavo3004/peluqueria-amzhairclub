import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CategoriaService } from '../../services/categoria.service';
import { Categoria } from '../../models/categoria.model';

@Component({
  imports: [FormsModule],
  selector: 'app-categorias',
  styleUrl: './categorias.css',
  templateUrl: './categorias.html',
})
export class Categorias implements OnInit {
  private categoriaService = inject(CategoriaService);

  categorias = signal<Categoria[]>([]);
  cargando = signal(false);
  editandoId = signal<number | null>(null);

  nombre = signal('');
  descripcion = signal('');

  mensaje = signal<{ tipo: 'success' | 'danger'; texto: string } | null>(null);

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.cargando.set(true);
    this.categoriaService.listar().subscribe({
      next: (data) => { this.categorias.set(data); this.cargando.set(false); },
      error: () => { this.mostrarMensaje('danger', 'No se pudo conectar con el backend (localhost:8080).'); this.cargando.set(false); },
    });
  }

  guardar(evento: Event): void {
    evento.preventDefault();
    if (!this.nombre().trim()) {
      this.mostrarMensaje('danger', 'El nombre de la categoría es obligatorio.');
      return;
    }

    const payload: Categoria = { nombre: this.nombre(), descripcion: this.descripcion() };
    const id = this.editandoId();
    const accion = id ? this.categoriaService.actualizar(id, payload) : this.categoriaService.crear(payload);

    accion.subscribe({
      next: () => {
        this.mostrarMensaje('success', id ? 'Categoría actualizada.' : 'Categoría registrada.');
        this.limpiarFormulario();
        this.cargarDatos();
      },
      error: (error) => this.mostrarMensaje('danger', error.error?.error || error.error?.message || 'Ocurrió un error al guardar.'),
    });
  }

  editar(categoria: Categoria): void {
    this.editandoId.set(categoria.id!);
    this.nombre.set(categoria.nombre);
    this.descripcion.set(categoria.descripcion ?? '');
  }

  eliminar(id: number): void {
    if (!confirm('¿Eliminar esta categoría?')) return;
    this.categoriaService.eliminar(id).subscribe({
      next: () => { this.mostrarMensaje('success', 'Categoría eliminada.'); this.cargarDatos(); },
      error: () => this.mostrarMensaje('danger', 'No se pudo eliminar: puede tener productos asociados.'),
    });
  }

  limpiarFormulario(): void {
    this.editandoId.set(null);
    this.nombre.set('');
    this.descripcion.set('');
  }

  private mostrarMensaje(tipo: 'success' | 'danger', texto: string): void {
    this.mensaje.set({ tipo, texto });
    setTimeout(() => this.mensaje.set(null), 4000);
  }
}
