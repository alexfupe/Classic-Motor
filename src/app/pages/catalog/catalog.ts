import { Component, computed, effect, inject, input, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Vehicle } from '../../core/models/vehicle';
import { VehicleService } from '../../core/services/vehicle';
import { VehicleCard } from '../../shared/vehicle-card/vehicle-card';

@Component({
  selector: 'app-catalog',
  imports: [RouterLink, VehicleCard],
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss',
})
export class Catalog implements OnInit {
  private readonly vehicleService = inject(VehicleService);

  // Enlace automático con query params (?categoria=...) gracias a withComponentInputBinding() (como en clase)
  readonly categoria = input<string>();

  // Estado reactivo local con Signals para el filtrado dinámico en tiempo real (requisito del PDF)
  readonly search = signal('');
  readonly selectedCategory = signal('Todas');
  readonly decade = signal('Todas');
  readonly loading = signal(true);

  // Consumo reactivo de la señal del servicio
  readonly vehicles = this.vehicleService.vehicles;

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

  // Lista calculada en tiempo real mediante computed() a partir de las señales
  readonly filtered = computed(() => {
    const term = this.search().trim().toLowerCase();
    const cat = this.selectedCategory();
    const dec = this.decade();

    return this.vehicles().filter((vehicle) => {
      const matchesText = !term || `${vehicle.brand} ${vehicle.name}`.toLowerCase().includes(term);
      const matchesCategory =
        cat === 'Todas' || vehicle.category.toLowerCase() === cat.toLowerCase();
      const matchesDecade = dec === 'Todas' || String(Math.floor(vehicle.year / 10) * 10) === dec;

      return matchesText && matchesCategory && matchesDecade;
    });
  });

  constructor() {
    // Sincroniza query params iniciales o modificados con la señal seleccionada
    effect(() => {
      const param = this.categoria();
      if (param) {
        this.selectedCategory.set(param);
      }
    });
  }

  ngOnInit(): void {
    this.vehicleService.cargarVehiculos().subscribe({
      next: () => this.loading.set(false),
      error: (err) => {
        console.error('No se pudo cargar el catálogo:', err);
        this.loading.set(false);
      },
    });
  }

  onSearch(event: Event): void {
    this.search.set((event.target as HTMLInputElement).value);
  }

  onCategory(event: Event): void {
    this.selectedCategory.set((event.target as HTMLSelectElement).value || 'Todas');
  }

  onDecade(event: Event): void {
    this.decade.set((event.target as HTMLSelectElement).value || 'Todas');
  }

  seleccionarCategoria(cat: string): void {
    this.selectedCategory.set(cat);
  }

  clearFilters(): void {
    this.search.set('');
    this.selectedCategory.set('Todas');
    this.decade.set('Todas');
  }
}
