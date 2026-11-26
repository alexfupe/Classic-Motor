import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { map, of } from 'rxjs';
import { Vehicle } from '../models/vehicle';
import { VehicleService } from '../services/vehicle';

/**
 * Carga el vehículo de /catalogo/:id antes de activar la vista.
 * Si el id no existe, redirige al catálogo (RedirectCommand), igual que en el proyecto de clase.
 */
export const vehicleResolver: ResolveFn<Vehicle | RedirectCommand> = (route) => {
  const vehicleService = inject(VehicleService);
  const router = inject(Router);
  const id = Number(route.paramMap.get('id'));

  const cached = vehicleService.obtenerPorId(id);
  if (cached) {
    return of(cached);
  }

  return vehicleService.cargarVehiculos().pipe(
    map((vehicles) => {
      const vehicle = vehicles.find((v) => v.id === id);
      return vehicle ?? new RedirectCommand(router.parseUrl('/catalogo'));
    }),
  );
};

/** Título dinámico para la pestaña del navegador */
export const vehicleTitle: ResolveFn<string> = (route) => {
  const vehicleService = inject(VehicleService);
  const id = Number(route.paramMap.get('id'));

  const cached = vehicleService.obtenerPorId(id);
  if (cached) {
    return `${cached.brand} ${cached.name} · Classic Motor`;
  }

  return vehicleService.cargarVehiculos().pipe(
    map((vehicles) => {
      const vehicle = vehicles.find((item) => item.id === id);
      return vehicle
        ? `${vehicle.brand} ${vehicle.name} · Classic Motor`
        : 'Vehículo · Classic Motor';
    }),
  );
};
