import { inject, Service, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, shareReplay, tap } from 'rxjs';
import { Vehicle } from '../models/vehicle';

@Service()
export class VehicleService {
  private readonly http = inject(HttpClient);
  private readonly url = 'data/vehicles.json';

  // Signal privada y modificable: solo este servicio la podrá cambiar (patrón visto en clase)
  private readonly _vehicles = signal<Vehicle[]>([]);

  // Versión de solo lectura para el resto de la aplicación
  readonly vehicles = this._vehicles.asReadonly();

  // Observable compartido: shareReplay(1) garantiza que solo se hace UNA petición HTTP
  // y todos los suscriptores (resolver, home, catalog) reciben el mismo resultado
  private readonly vehicles$ = this.http.get<Vehicle[]>(this.url).pipe(
    tap((data) => this._vehicles.set(data)),
    shareReplay(1),
  );

  // Método principal: siempre devuelve el observable (shareReplay evita la doble petición)
  getVehicles(): Observable<Vehicle[]> {
    return this.vehicles$;
  }

  // Alias para mantener compatibilidad con los componentes que lo usan
  cargarVehiculos(): Observable<Vehicle[]> {
    return this.vehicles$;
  }

  // Devuelve todos los vehículos, opcionalmente filtrados por categoría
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

  // Recibo el id y devuelvo el id del vehículo siguiente (navegación cíclica, igual que en clase)
  idSiguiente(idActual: number): number {
    const lista = this._vehicles();
    if (lista.length === 0) return idActual;
    const indice = lista.findIndex((v) => v.id === idActual);
    if (indice === -1) return lista[0].id;
    return lista[(indice + 1) % lista.length].id;
  }
}
