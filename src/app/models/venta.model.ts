export interface DetalleVenta {
  id_producto: number;
  cantidad: number;
  nombreProducto?: string;
  precioUnitario?: number;
  subtotal?: number;
}

export interface VentaRequest {
  metodoPago: string;
  detalles: DetalleVenta[];
}

export interface VentaResponse {
  id: number;
  fecha: string;
  total: number;
  metodoPago: string;
  nombreUsuario: string;
  detalles: DetalleVenta[];
}
