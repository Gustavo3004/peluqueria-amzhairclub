import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ProductoService } from '../../services/producto.service';
import { CategoriaService } from '../../services/categoria.service';
import { ProveedorService } from '../../services/proveedor.service';
import { Producto } from '../../models/producto.model';

const STOCK_MINIMO_DEFECTO = 8;

@Component({
  imports: [CurrencyPipe],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {
  private productoService = inject(ProductoService);
  private categoriaService = inject(CategoriaService);
  private proveedorService = inject(ProveedorService);

  productos = signal<Producto[]>([]);
  totalCategorias = signal(0);
  proveedoresActivos = signal(0);
  cargando = signal(false);
  errorConexion = signal(false);

  productosStockBajo = computed(() =>
    this.productos().filter((p) => p.stock < STOCK_MINIMO_DEFECTO)
  );

  valorInventario = computed(() =>
    this.productos().reduce((acc, p) => acc + p.stock * p.precio_unitario, 0)
  );

  ngOnInit(): void {
    this.cargando.set(true);
    this.productoService.listar().subscribe({
      next: (data) => { this.productos.set(data); this.cargando.set(false); },
      error: () => { this.errorConexion.set(true); this.cargando.set(false); },
    });
    this.categoriaService.listar().subscribe({
      next: (data) => this.totalCategorias.set(data.length),
      error: () => {},
    });
    this.proveedorService.listar().subscribe({
      next: (data) => this.proveedoresActivos.set(data.filter((p) => p.activo !== false).length),
      error: () => {},
    });
  }
}
