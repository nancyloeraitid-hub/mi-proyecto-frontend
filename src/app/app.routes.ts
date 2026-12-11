import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Registro } from './registro/registro';
import { Mapa } from './mapa/mapa';
import { Alertas } from './alertas/alertas';
import { Perfil } from './perfil/perfil';
import { Reportes } from './reportes/reportes';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'registro', component: Registro },
  { path: 'mapa', component: Mapa },
  { path: 'reportes', component: Reportes },
  { path: 'alertas', component: Alertas },
  { path: 'perfil', component: Perfil }
];
