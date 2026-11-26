import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Vehicle } from '../../core/models/vehicle';

@Component({
  selector: 'app-vehicle-card',
  imports: [RouterLink],
  templateUrl: './vehicle-card.html',
  styleUrl: './vehicle-card.scss',
})
export class VehicleCard {
  readonly vehicle = input.required<Vehicle>();
  readonly priority = input(false);
}
