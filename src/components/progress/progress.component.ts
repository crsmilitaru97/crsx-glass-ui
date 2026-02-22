import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'crsx-progress',
  templateUrl: './progress.component.html',
  styleUrls: ['./progress.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProgressComponent {
  value = input<number>(0);
  severity = input<'primary' | 'success' | 'warning' | 'danger'>('primary');
  disabled = input<boolean>(false);
  showValue = input<boolean>(true);
  indeterminate = input<boolean>(false);
  height = input<string>();
  trackColor = input<string>();
}
