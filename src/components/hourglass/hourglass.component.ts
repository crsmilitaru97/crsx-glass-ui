import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'crsx-hourglass',
  templateUrl: './hourglass.component.html',
  styleUrls: ['./hourglass.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HourglassComponent {
  size = input<'small' | 'medium' | 'large'>('medium');
  speed = input<number>(8); // Animation duration in seconds
  sandColor = input<string>();
  frameColor = input<string>();
  glassColor = input<string>();
}
