import { Component, ChangeDetectionStrategy, input, output, signal, computed, effect } from '@angular/core';

interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  isSelected: boolean;
  isDisabled: boolean;
}

@Component({
  selector: 'crsx-calendar',
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalendarComponent {
  loading = input<boolean>(false);
  disabled = input<boolean>(false);
  initialDate = input<Date>(new Date());
  minDate = input<Date | null>(null);
  maxDate = input<Date | null>(null);
  dateChange = output<Date>();

  currentDate = signal(new Date());
  selectedDate = signal<Date | null>(null);

  daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  constructor() {
    effect(() => {
      const initial = this.initialDate();
      this.currentDate.set(initial);
      this.selectedDate.set(initial);
    });
  }

  currentMonthAndYear = computed(() => {
    return this.currentDate().toLocaleString('default', { month: 'long', year: 'numeric' });
  });

  calendarGrid = computed<CalendarDay[]>(() => {
    const date = this.currentDate();
    const year = date.getFullYear();
    const month = date.getMonth();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const min = this.minDate();
    if(min) min.setHours(0,0,0,0);

    const max = this.maxDate();
    if(max) max.setHours(0,0,0,0);

    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);

    const firstDayOfWeek = firstDayOfMonth.getDay();
    const totalDays = lastDayOfMonth.getDate();

    const grid: CalendarDay[] = [];
    
    const createDay = (dayDate: Date): CalendarDay => {
      const isSelected = !!this.selectedDate() && dayDate.getTime() === this.selectedDate()!.getTime();
      const isToday = dayDate.getTime() === today.getTime();
      const isDisabled = (!!min && dayDate.getTime() < min.getTime()) || (!!max && dayDate.getTime() > max.getTime());
      return { date: dayDate, isCurrentMonth: dayDate.getMonth() === month, isToday, isSelected, isDisabled };
    };

    // Days from previous month
    for (let i = firstDayOfWeek; i > 0; i--) {
      grid.push(createDay(new Date(year, month, 1 - i)));
    }

    // Days of current month
    for (let i = 1; i <= totalDays; i++) {
      grid.push(createDay(new Date(year, month, i)));
    }

    // Days from next month
    const gridEndCount = 42 - grid.length;
    for (let i = 1; i <= gridEndCount; i++) {
       grid.push(createDay(new Date(year, month + 1, i)));
    }

    return grid;
  });

  previousMonth(): void {
    if (this.disabled()) return;
    this.currentDate.update(d => {
      const newDate = new Date(d);
      newDate.setMonth(newDate.getMonth() - 1);
      return newDate;
    });
  }

  nextMonth(): void {
    if (this.disabled()) return;
    this.currentDate.update(d => {
      const newDate = new Date(d);
      newDate.setMonth(newDate.getMonth() + 1);
      return newDate;
    });
  }

  selectDate(day: CalendarDay): void {
    if (this.disabled() || !day.isCurrentMonth || day.isDisabled) return;
    this.selectedDate.set(day.date);
    this.dateChange.emit(day.date);
  }
}
