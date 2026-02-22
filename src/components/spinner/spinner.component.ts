import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'crsx-spinner',
  templateUrl: './spinner.component.html',
  styleUrls: ['./spinner.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpinnerComponent {
  size = input<'small' | 'medium' | 'large'>('medium');
  speed = input<number>(1); // Animation duration in seconds
  color = input<string>();
  thickness = input<string>();
}
