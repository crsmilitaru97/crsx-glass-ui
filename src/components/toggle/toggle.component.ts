import { Component, ChangeDetectionStrategy, input, model } from '@angular/core';

@Component({
  selector: 'crsx-toggle',
  templateUrl: './toggle.component.html',
  styleUrls: ['./toggle.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToggleComponent {
  isChecked = model(false);
  loading = input<boolean>(false);
  disabled = input<boolean>(false);
  size = input<'small' | 'medium' | 'large'>('medium');
  onColor = input<string>();

  toggle(): void {
    if (this.loading() || this.disabled()) return;
    this.isChecked.update(checked => !checked);
  }
}
