export interface Producto {
  id?: number;
  nombre: string;
  precio_unitario: number;
  stock: number;
  categoriaId: number;
  nombreCategoria?: string;
}
