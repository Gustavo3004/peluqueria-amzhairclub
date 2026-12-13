import { Component, inject, OnInit, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../services/producto.service';
import { CategoriaService } from '../../services/categoria.service';
import { Producto } from '../../models/producto.model';
import { Categoria } from '../../models/categoria.model';

@Component({
  imports: [CurrencyPipe, FormsModule],
  selector: 'app-productos',
  styleUrl: './productos.css',
  templateUrl: './productos.html',
})
export class Productos implements OnInit {
  private productoService = inject(ProductoService);
  private categoriaService = inject(CategoriaService);

  productos = signal<Producto[]>([]);
  categorias = signal<Categoria[]>([]);
  cargando = signal(false);
  editandoId = signal<number | null>(null);

  nombre = signal('');
  precioUnitario = signal<number>(0);
  stock = signal<number>(0);
  categoriaId = signal<number>(0);

  mensaje = signal<{ tipo: 'success' | 'danger'; texto: string } | null>(null);

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.cargando.set(true);
    this.productoService.listar().subscribe({
      next: (data) => { this.productos.set(data); this.cargando.set(false); },
      error: () => { this.mostrarMensaje('danger', 'No se pudo conectar con el backend (localhost:8080).'); this.cargando.set(false); },
    });
    this.categoriaService.listar().subscribe({
      next: (data) => this.categorias.set(data),
      error: () => {},
    });
  }

  guardar(evento: Event): void {
    evento.preventDefault();
    if (!this.nombre().trim() || this.precioUnitario() <= 0 || this.stock() < 0 || !this.categoriaId()) {
      this.mostrarMensaje('danger', 'Completa todos los campos con valores válidos.');
      return;
    }

    const payload: Producto = {
      nombre: this.nombre(),
      precio_unitario: this.precioUnitario(),
      stock: this.stock(),
      categoriaId: Number(this.categoriaId()),
    };

    const id = this.editandoId();
    const accion = id
      ? this.productoService.actualizar(id, payload)
      : this.productoService.crear(payload);

    accion.subscribe({
      next: () => {
        this.mostrarMensaje('success', id ? 'Producto actualizado.' : 'Producto registrado.');
        this.limpiarFormulario();
        this.cargarDatos();
      },
      error: (error) => this.mostrarMensaje('danger', error.error?.error || error.error?.message || 'Ocurrió un error al guardar.'),
    });
  }

  editar(producto: Producto): void {
    this.editandoId.set(producto.id!);
    this.nombre.set(producto.nombre);
    this.precioUnitario.set(producto.precio_unitario);
    this.stock.set(producto.stock);
    this.categoriaId.set(producto.categoriaId);
  }

  eliminar(id: number): void {
    if (!confirm('¿Eliminar este producto?')) return;
    this.productoService.eliminar(id).subscribe({
      next: () => { this.mostrarMensaje('success', 'Producto eliminado.'); this.cargarDatos(); },
      error: () => this.mostrarMensaje('danger', 'No se pudo eliminar el producto.'),
    });
  }

  limpiarFormulario(): void {
    this.editandoId.set(null);
    this.nombre.set('');
    this.precioUnitario.set(0);
    this.stock.set(0);
    this.categoriaId.set(0);
  }

  private mostrarMensaje(tipo: 'success' | 'danger', texto: string): void {
    this.mensaje.set({ tipo, texto });
    setTimeout(() => this.mensaje.set(null), 4000);
  }
}
