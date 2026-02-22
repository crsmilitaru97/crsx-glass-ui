import { Component, ChangeDetectionStrategy, input, signal } from '@angular/core';

@Component({
  selector: 'crsx-tab',
  templateUrl: './tab.component.html',
  styleUrls: ['./tab.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabComponent {
  title = input.required<string>();
  active = signal(false);
}