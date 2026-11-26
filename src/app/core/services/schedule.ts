import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, shareReplay } from 'rxjs';
import { ScheduleDay } from '../models/schedule';

@Service()
export class ScheduleService {
  private readonly http = inject(HttpClient);
  private readonly url = '/data/schedule.json';

  private readonly schedule$ = this.http.get<ScheduleDay[]>(this.url).pipe(shareReplay(1));

  getSchedule(): Observable<ScheduleDay[]> {
    return this.schedule$;
  }
}
