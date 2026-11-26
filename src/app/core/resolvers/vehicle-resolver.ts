import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { map } from 'rxjs';
import { Vehicle } from '../models/vehicle';
import { VehicleService } from '../services/vehicle';

/**
 * Carga el vehículo de /catalogo/:id antes de activar la vista.
 * Si el id no existe, redirige al catálogo (RedirectCommand).
 */
export const vehicleResolver: ResolveFn<Vehicle | RedirectCommand> = (route) => {
  const vehicleService = inject(VehicleService);
  const router = inject(Router);
  const id = Number(route.paramMap.get('id'));

  return vehicleService
    .getVehicles()
    .pipe(
      map(
        (vehicles) =>
          vehicles.find((vehicle) => vehicle.id === id) ??
          new RedirectCommand(router.parseUrl('/catalogo')),
      ),
    );
};

/** Título dinámico: «Jaguar E-Type 3.8 · Rally Classic Motor». */
export const vehicleTitle: ResolveFn<string> = (route) => {
  const vehicleService = inject(VehicleService);
  const id = Number(route.paramMap.get('id'));

  return vehicleService.getVehicles().pipe(
    map((vehicles) => {
      const vehicle = vehicles.find((item) => item.id === id);
      return vehicle
        ? `${vehicle.brand} ${vehicle.name} · Rally Classic Motor`
        : 'Vehículo · Rally Classic Motor';
    }),
  );
};
