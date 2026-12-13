export interface Usuario {
  id?: number;
  dni: string;
  nombres: string;
  apellidos: string;
  telefono: string;
  correo: string;
  password?: string;
  activo?: boolean;
  rolId: number;
  nombreRol?: string;
}
