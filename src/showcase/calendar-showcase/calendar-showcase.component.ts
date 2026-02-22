import { Component, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabViewComponent } from '../../components/tab-view/tab-view.component';
import { TabComponent } from '../../components/tab/tab.component';
import { GroupComponent } from '../../components/group/group.component';
import { CalendarComponent } from '../../components/calendar/calendar.component';
import { CodeComponent } from '../../components/code/code.component';

@Component({
  selector: 'crsx-calendar-showcase',
  templateUrl: './calendar-showcase.component.html',
  styleUrls: ['./calendar-showcase.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TabViewComponent, TabComponent, GroupComponent, CalendarComponent, CodeComponent]
})
export class CalendarShowcaseComponent {
  calendarDate = signal(new Date());

  calendarMinDate = computed(() => {
    const d = this.calendarDate();
    return new Date(d.getFullYear(), d.getMonth(), 5);
  });
  calendarMaxDate = computed(() => {
    const d = this.calendarDate();
    return new Date(d.getFullYear(), d.getMonth(), 25);
  });

  calendarCodeExample = signal<string>(`<!-- In component.ts -->
minDate = new Date(2024, 5, 10);
maxDate = new Date(2024, 5, 20);
...
<!-- In component.html -->
<crsx-calendar 
  [(initialDate)]="selectedDay"
  [minDate]="minDate"
  [maxDate]="maxDate">
</crsx-calendar>`);
}
