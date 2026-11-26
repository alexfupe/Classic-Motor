import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Vehicle } from '../../core/models/vehicle';
import { VehicleService } from '../../core/services/vehicle';
import { VehicleCard } from '../../shared/vehicle-card/vehicle-card';

@Component({
  selector: 'app-catalog',
  imports: [VehicleCard],
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss',
})
export class Catalog implements OnInit {
  private readonly vehicleService = inject(VehicleService);

  readonly vehicles = signal<Vehicle[]>([]);
  readonly loading = signal(true);

  readonly search = signal('');
  readonly category = signal('Todas');
  readonly decade = signal('Todas');

  readonly categories = computed(() => [
    'Todas',
    ...new Set(this.vehicles().map((vehicle) => vehicle.category)),
  ]);

  readonly decades = computed(() => [
    'Todas',
    ...[...new Set(this.vehicles().map((vehicle) => Math.floor(vehicle.year / 10) * 10))]
      .sort((a, b) => a - b)
      .map(String),
  ]);

  readonly filtered = computed(() => {
    const term = this.search().trim().toLowerCase();
    const category = this.category();
    const decade = this.decade();

    return this.vehicles().filter((vehicle) => {
      const matchesText = !term || `${vehicle.brand} ${vehicle.name}`.toLowerCase().includes(term);
      const matchesCategory = category === 'Todas' || vehicle.category === category;
      const matchesDecade =
        decade === 'Todas' || String(Math.floor(vehicle.year / 10) * 10) === decade;

      return matchesText && matchesCategory && matchesDecade;
    });
  });

  ngOnInit(): void {
    this.vehicleService.getVehicles().subscribe({
      next: (data) => {
        this.vehicles.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('No se pudo cargar el catálogo', err);
        this.loading.set(false);
      },
    });
  }

  onSearch(event: Event): void {
    this.search.set((event.target as HTMLInputElement).value);
  }

  onCategory(event: Event): void {
    this.category.set((event.target as HTMLSelectElement).value || 'Todas');
  }

  onDecade(event: Event): void {
    this.decade.set((event.target as HTMLSelectElement).value || 'Todas');
  }

  clearFilters(): void {
    this.search.set('');
    this.category.set('Todas');
    this.decade.set('Todas');
  }
}
