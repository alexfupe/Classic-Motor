import { Component, computed, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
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

  // Consumo reactivo directo de la señal del servicio
  readonly vehicles = this.vehicleService.vehicles;
  readonly featured = computed(() => this.vehicles().filter((vehicle) => vehicle.featured));

  ngOnInit(): void {
    this.vehicleService.cargarVehiculos().subscribe({
      error: (err) => console.error('Error al cargar los vehículos destacados:', err),
    });
  }
}
