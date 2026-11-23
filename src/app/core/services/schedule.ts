import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ScheduleDay } from '../models/schedule';

@Injectable({ providedIn: 'root' })
export class ScheduleService {
  private readonly http = inject(HttpClient);
  private readonly url = '/data/schedule.json';

  getSchedule(): Observable<ScheduleDay[]> {
    return this.http.get<ScheduleDay[]>(this.url);
  }
}
