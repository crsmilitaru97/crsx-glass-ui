import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { SpinnerComponent } from '../spinner/spinner.component';

@Component({
  selector: 'crsx-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SpinnerComponent]
})
export class ButtonComponent {
  loading = input<boolean>(false);
  disabled = input<boolean>(false);
  severity = input<'primary' | 'success' | 'warning' | 'danger'>('primary');
  icon = input<string>();
  size = input<'small' | 'medium' | 'large'>('medium');
  iconPosition = input<'left' | 'right'>('left');
  fullWidth = input<boolean>(false);
  variant = input<'solid' | 'outline' | 'ghost'>('solid');
}
