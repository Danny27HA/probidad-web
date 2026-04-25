import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Nosotros } from './pages/nosotros/nosotros';
import { Especialidades } from './pages/especialidades/especialidades';
import { RentasVentas } from './pages/rentas-ventas/rentas-ventas';
import { Contacto } from './pages/contacto/contacto';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'nosotros', component: Nosotros },
  { path: 'especialidades', component: Especialidades },
  { path: 'renta-venta', component: RentasVentas },
  { path: 'contacto', component: Contacto },
  { path: '**', redirectTo: '' }
];