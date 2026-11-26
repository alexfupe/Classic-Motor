import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, shareReplay } from 'rxjs';
import { Vehicle } from '../models/vehicle';

@Service()
export class VehicleService {
  private readonly http = inject(HttpClient);
  private readonly url = '/data/vehicles.json';

  // Una sola petición: catálogo, inicio y resolver comparten la misma lista.
  private readonly vehicles$ = this.http.get<Vehicle[]>(this.url).pipe(shareReplay(1));

  getVehicles(): Observable<Vehicle[]> {
    return this.vehicles$;
  }
}
