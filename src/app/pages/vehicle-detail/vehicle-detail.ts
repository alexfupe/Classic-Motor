import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Vehicle } from '../../core/models/vehicle';

@Component({
  selector: 'app-vehicle-detail',
  imports: [RouterLink],
  templateUrl: './vehicle-detail.html',
  styleUrl: './vehicle-detail.scss',
})
export class VehicleDetail {
  // El resolver entrega la clave `vehicle` y withComponentInputBinding la enlaza aquí.
  readonly vehicle = input.required<Vehicle>();
}
