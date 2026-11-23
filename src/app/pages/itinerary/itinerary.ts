import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ScheduleDay } from '../../core/models/schedule';
import { ScheduleService } from '../../core/services/schedule';

@Component({
  selector: 'app-itinerary',
  imports: [],
  templateUrl: './itinerary.html',
  styleUrl: './itinerary.scss',
})
export class Itinerary implements OnInit {
  private readonly scheduleService = inject(ScheduleService);

  readonly days = signal<ScheduleDay[]>([]);
  readonly loading = signal(true);
  readonly totalStages = computed(() =>
    this.days().reduce((total, day) => total + day.stages.length, 0),
  );

  ngOnInit(): void {
    this.scheduleService.getSchedule().subscribe({
      next: (data) => {
        this.days.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('No se pudo cargar el itinerario', err);
        this.loading.set(false);
      },
    });
  }
}
