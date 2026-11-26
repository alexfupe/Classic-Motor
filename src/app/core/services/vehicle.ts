import { inject, Service, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, shareReplay, tap } from 'rxjs';
import { Vehicle } from '../models/vehicle';

@Service()
export class VehicleService {
  private readonly http = inject(HttpClient);
  private readonly url = '/data/vehicles.json';

  // Signal privada y modificable: solo este servicio la podrá cambiar (patrón visto en clase)
  private readonly _vehicles = signal<Vehicle[]>([]);

  // Versión de solo lectura de esta variable para el resto de la aplicación
  readonly vehicles = this._vehicles.asReadonly();

  // Flujo compartido para consumo de datos desde el archivo mock JSON local
  private readonly vehicles$ = this.http.get<Vehicle[]>(this.url).pipe(
    tap((data) => this._vehicles.set(data)),
    shareReplay(1),
  );

  constructor() {
    // Carga inicial reactiva del archivo JSON local (mock JSON)
    this.cargarVehiculos().subscribe({
      error: (err) => console.error('Error al cargar datos del mock JSON:', err),
    });
  }

  // Carga reactiva de los vehículos desde el mock JSON
  cargarVehiculos(): Observable<Vehicle[]> {
    if (this._vehicles().length > 0) {
      return of(this._vehicles());
    }
    return this.vehicles$;
  }

  // Método de compatibilidad para flujos reactivos
  getVehicles(): Observable<Vehicle[]> {
    return this.cargarVehiculos();
  }

  // Devuelve todos los vehículos, opcionalmente filtrados por categoría (como en la pizzería de clase)
  obtenerTodos(categoria?: string): Vehicle[] {
    const lista = this._vehicles();
    return categoria && categoria !== 'Todas'
      ? lista.filter((v) => v.category.toLowerCase() === categoria.toLowerCase())
      : lista;
  }

  // Buscar por id. Puede no existir (devuelve undefined)
  obtenerPorId(id: number): Vehicle | undefined {
    return this._vehicles().find((v) => v.id === id);
  }

  // Recibo el id y devuelvo el id del vehículo siguiente (navegación cíclica en detalle, como en clase)
  idSiguiente(idActual: number): number {
    const lista = this._vehicles();
    if (lista.length === 0) return idActual;
    const indice = lista.findIndex((v) => v.id === idActual);
    if (indice === -1) return lista[0].id;
    return lista[(indice + 1) % lista.length].id;
  }
}
