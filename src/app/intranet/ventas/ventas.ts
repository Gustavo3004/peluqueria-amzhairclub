import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VentaService } from '../../services/venta.service';
import { ProductoService } from '../../services/producto.service';
import { VentaResponse, DetalleVenta } from '../../models/venta.model';
import { Producto } from '../../models/producto.model';

@Component({
  imports: [CurrencyPipe, DatePipe, FormsModule],
  selector: 'app-ventas',
  styleUrl: './ventas.css',
  templateUrl: './ventas.html',
})
export class Ventas implements OnInit {
  private ventaService = inject(VentaService);
  private productoService = inject(ProductoService);

  productos = signal<Producto[]>([]);
  ventas = signal<VentaResponse[]>([]);
  cargando = signal(false);

  productoSeleccionado = signal<number>(0);
  cantidad = signal<number>(1);
  metodoPago = signal('Efectivo');
  carrito = signal<DetalleVenta[]>([]);

  mensaje = signal<{ tipo: 'success' | 'danger'; texto: string } | null>(null);

  totalCarrito = computed(() =>
    this.carrito().reduce((acc, d) => acc + (d.subtotal ?? 0), 0)
  );

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.cargando.set(true);
    this.productoService.listar().subscribe({
      next: (data) => this.productos.set(data),
      error: () => this.mostrarMensaje('danger', 'No se pudo conectar con el backend (localhost:8080).'),
    });
    this.ventaService.listar().subscribe({
      next: (data) => { this.ventas.set(data); this.cargando.set(false); },
      error: () => this.cargando.set(false),
    });
  }

  agregarAlCarrito(): void {
    const productoId = Number(this.productoSeleccionado());
    const producto = this.productos().find((p) => p.id === productoId);
    if (!producto || this.cantidad() <= 0) {
      this.mostrarMensaje('danger', 'Selecciona un producto y una cantidad válida.');
      return;
    }

    const detalle: DetalleVenta = {
      id_producto: producto.id!,
      cantidad: this.cantidad(),
      nombreProducto: producto.nombre,
      precioUnitario: producto.precio_unitario,
      subtotal: producto.precio_unitario * this.cantidad(),
    };
    this.carrito.update((lista) => [...lista, detalle]);
    this.cantidad.set(1);
  }

  quitarDelCarrito(index: number): void {
    this.carrito.update((lista) => lista.filter((_, i) => i !== index));
  }

  registrarVenta(): void {
    if (this.carrito().length === 0) {
      this.mostrarMensaje('danger', 'Agrega al menos un producto a la venta.');
      return;
    }

    this.ventaService.registrar({
      metodoPago: this.metodoPago(),
      detalles: this.carrito().map((d) => ({ id_producto: d.id_producto, cantidad: d.cantidad })),
    }).subscribe({
      next: () => {
        this.mostrarMensaje('success', 'Venta registrada correctamente.');
        this.carrito.set([]);
        this.cargarDatos();
      },
      error: (error) => this.mostrarMensaje('danger', error.error?.error || error.error?.message || 'Ocurrió un error al registrar la venta.'),
    });
  }

  private mostrarMensaje(tipo: 'success' | 'danger', texto: string): void {
    this.mensaje.set({ tipo, texto });
    setTimeout(() => this.mensaje.set(null), 4000);
  }
}
