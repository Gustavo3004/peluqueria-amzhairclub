import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Inicio } from './pages/inicio/inicio';
import { Servicios } from './pages/servicios/servicios';
import { Galeria } from './pages/galeria/galeria';
import { Nosotros } from './pages/nosotros/nosotros';
import { Contacto } from './pages/contacto/contacto';
import { Login } from './pages/login/login';
import { LayoutIntranet } from './intranet/layout-intranet/layout-intranet';
import { Dashboard } from './intranet/dashboard/dashboard';
import { Productos } from './intranet/productos/productos';
import { Proveedores } from './intranet/proveedores/proveedores';
import { Categorias } from './intranet/categorias/categorias';
import { Usuarios } from './intranet/usuarios/usuarios';
import { Ventas } from './intranet/ventas/ventas';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    // Sitio publico: pagina informativa para los clientes de la peluqueria
    path: '', component: Layout,
    children: [
      { path: '', redirectTo: 'inicio', pathMatch: 'full' },
      { path: 'inicio', component: Inicio },
      { path: 'servicios', component: Servicios },
      { path: 'galeria', component: Galeria },
      { path: 'nosotros', component: Nosotros },
      { path: 'contacto', component: Contacto },
    ]
  },

  // Autenticacion: login del personal, conectado al backend (Spring Boot + JWT)
  { path: 'login', component: Login },

  {
    // Intranet: panel interno de gestion de inventario para el personal/administracion del negocio
    // Protegido por authGuard: sin sesion iniciada, redirige a /login
    path: 'intranet', component: LayoutIntranet, canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: Dashboard },
      { path: 'productos', component: Productos },
      { path: 'categorias', component: Categorias },
      { path: 'ventas', component: Ventas },
      { path: 'proveedores', component: Proveedores },
      // Solo administradores pueden gestionar usuarios del personal
      { path: 'usuarios', component: Usuarios, canActivate: [roleGuard] },
    ]
  },

  { path: '**', redirectTo: 'inicio' }
];
