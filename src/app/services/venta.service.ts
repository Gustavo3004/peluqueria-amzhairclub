import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { VentaRequest, VentaResponse } from '../models/venta.model';

@Injectable({ providedIn: 'root' })
export class VentaService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/v1/ventas';

  registrar(venta: VentaRequest) {
    return this.http.post<VentaResponse>(this.apiUrl, venta);
  }

  listar() {
    return this.http.get<VentaResponse[]>(this.apiUrl);
  }
}
