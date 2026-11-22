import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Vehicle } from '../models/vehicle';

@Injectable({ providedIn: 'root' })
export class VehicleService {
  private readonly http = inject(HttpClient);
  private readonly url = '/data/vehicles.json';

  getVehicles(): Observable<Vehicle[]> {
    return this.http.get<Vehicle[]>(this.url);
  }
}
