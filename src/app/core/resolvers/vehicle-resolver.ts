import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { map } from 'rxjs';
import { Vehicle } from '../models/vehicle';
import { VehicleService } from '../services/vehicle';

/**
 * Siempre carga desde el observable (con shareReplay ya no hace otra petición HTTP).
 * Si el id no existe, redirige al catálogo igual que en el proyecto de clase.
 */
export const vehicleResolver: ResolveFn<Vehicle | RedirectCommand> = (route) => {
  const vehicleService = inject(VehicleService);
  const router = inject(Router);
  const id = Number(route.paramMap.get('id'));

  return vehicleService.getVehicles().pipe(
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

  return vehicleService.getVehicles().pipe(
    map((vehicles) => {
      const vehicle = vehicles.find((item) => item.id === id);
      return vehicle
        ? `${vehicle.brand} ${vehicle.name} · Classic Motor`
        : 'Vehículo · Classic Motor';
    }),
  );
};
