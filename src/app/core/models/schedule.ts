export interface ScheduleStage {
  time: string;
  title: string;
  description: string;
  place: string;
}

export interface ScheduleDay {
  id: number;
  date: string;
  label: string;
  title: string;
  stages: ScheduleStage[];
}
