import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Vehicle } from '../../core/models/vehicle';
import { VehicleService } from '../../core/services/vehicle';
import { VehicleCard } from '../../shared/vehicle-card/vehicle-card';

@Component({
  selector: 'app-home',
  imports: [RouterLink, VehicleCard],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  private readonly vehicleService = inject(VehicleService);

  readonly vehicles = signal<Vehicle[]>([]);
  readonly featured = computed(() => this.vehicles().filter((vehicle) => vehicle.featured));

  ngOnInit(): void {
    this.vehicleService.getVehicles().subscribe({
      next: (data) => this.vehicles.set(data),
      error: (err) => console.error('No se pudieron cargar los destacados', err),
    });
  }
}
