import { Routes } from '@angular/router';
import { vehicleResolver, vehicleTitle } from './core/resolvers/vehicle-resolver';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  {
    path: 'inicio',
    title: 'Inicio · Classic Motor Club',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'catalogo',
    title: 'Catálogo · Classic Motor Club',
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
    title: 'Itinerario · Classic Motor Club',
    loadComponent: () => import('./pages/itinerary/itinerary').then((m) => m.Itinerary),
  },
  {
    path: 'registro',
    title: 'Registro · Classic Motor Club',
    loadComponent: () => import('./pages/register/register').then((m) => m.Register),
  },
  {
    path: 'guia-estilo',
    title: 'Guía de estilo · Classic Motor Club',
    loadComponent: () => import('./pages/style-guide/style-guide').then((m) => m.StyleGuide),
  },
  // Siempre la última ruta: cualquier ruta desconocida muestra el 404 (patrón visto en clase)
  {
    path: '**',
    title: 'No encontrada · Classic Motor Club',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
  },
];
