import { Component, input } from '@angular/core';
import { Vehicle } from '../../core/models/vehicle';

@Component({
  selector: 'app-vehicle-card',
  imports: [],
  templateUrl: './vehicle-card.html',
  styleUrl: './vehicle-card.scss',
})
export class VehicleCard {
  readonly vehicle = input.required<Vehicle>();
  readonly priority = input(false);
}
