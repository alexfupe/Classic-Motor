import { Routes } from '@angular/router';
import { vehicleResolver, vehicleTitle } from './core/resolvers/vehicle-resolver';

export const routes: Routes = [
  {
    path: '',
    title: 'Inicio - Rally Classic Motor',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'catalogo',
    title: 'Catálogo - Rally Classic Motor',
    loadComponent: () => import('./pages/catalog/catalog').then((m) => m.Catalog),
  },
  {
    path: 'catalogo/:id',
    title: vehicleTitle,
    resolve: { vehicle: vehicleResolver },
    loadComponent: () =>
      import('./pages/vehicle-detail/vehicle-detail').then((m) => m.VehicleDetail),
  },
  {
    path: 'itinerario',
    title: 'Itinerario - Rally Classic Motor',
    loadComponent: () => import('./pages/itinerary/itinerary').then((m) => m.Itinerary),
  },
  {
    path: 'registro',
    title: 'Registro - Rally Classic Motor',
    loadComponent: () => import('./pages/register/register').then((m) => m.Register),
  },
  {
    path: 'guia-estilo',
    title: 'Guía de estilo - Rally Classic Motor',
    loadComponent: () => import('./pages/style-guide/style-guide').then((m) => m.StyleGuide),
  },
  // Siempre la última: cualquier ruta desconocida muestra el 404.
  {
    path: '**',
    title: 'Página no encontrada - Rally Classic Motor',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
  },
];
