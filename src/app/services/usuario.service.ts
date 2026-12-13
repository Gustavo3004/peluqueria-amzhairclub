import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Usuario } from '../models/usuario.model';

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/v1/usuarios';

  listar() {
    return this.http.get<Usuario[]>(this.apiUrl);
  }

  crear(usuario: Usuario) {
    return this.http.post<Usuario>(this.apiUrl, usuario);
  }

  actualizar(id: number, usuario: Usuario) {
    return this.http.put<Usuario>(`${this.apiUrl}/${id}`, usuario);
  }

  cambiarEstado(id: number, estado: boolean) {
    return this.http.patch<void>(`${this.apiUrl}/${id}/estado?estado=${estado}`, {});
  }
}
