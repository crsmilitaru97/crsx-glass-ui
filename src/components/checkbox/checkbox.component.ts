import { Component, ChangeDetectionStrategy, input, model } from '@angular/core';

@Component({
  selector: 'crsx-checkbox',
  templateUrl: './checkbox.component.html',
  styleUrls: ['./checkbox.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CheckboxComponent {
  label = input<string>('');
  loading = input<boolean>(false);
  disabled = input<boolean>(false);
  isChecked = model(false);
  size = input<'small' | 'medium' | 'large'>('medium');
  boxColor = input<string>();

  toggle(): void {
    if (this.loading() || this.disabled()) return;
    this.isChecked.update(checked => !checked);
  }
}
