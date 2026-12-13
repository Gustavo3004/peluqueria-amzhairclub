export interface AuthRequest {
  correo: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  correo: string;
  nombres: string;
  apellidos: string;
  rol: string;
}
