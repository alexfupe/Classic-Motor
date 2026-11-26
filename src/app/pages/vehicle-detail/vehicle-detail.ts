import { Component, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Vehicle } from '../../core/models/vehicle';
import { VehicleService } from '../../core/services/vehicle';

@Component({
  selector: 'app-vehicle-detail',
  imports: [RouterLink],
  templateUrl: './vehicle-detail.html',
  styleUrl: './vehicle-detail.scss',
})
export class VehicleDetail {
  private readonly vehicleService = inject(VehicleService);
  private readonly router = inject(Router);

  // El resolver entrega la clave `vehicle` y withComponentInputBinding la enlaza aquí
  readonly vehicle = input.required<Vehicle>();

  // Navegación secuencial al siguiente vehículo (idSiguiente aprendido en clase)
  siguiente(): void {
    const nextId = this.vehicleService.idSiguiente(this.vehicle().id);
    this.router.navigate(['/catalogo', nextId]);
  }

  // Redirección directa al formulario de inscripción (igual que reservar() en la pizzería)
  inscribir(): void {
    this.router.navigateByUrl('/registro');
  }
}
