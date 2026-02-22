import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';

let nextId = 0;

@Component({
  selector: 'crsx-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InputComponent {
  type = input<string>('text');
  placeholder = input<string>('');
  loading = input<boolean>(false);
  disabled = input<boolean>(false);
  label = input<string>('');
  iconLeft = input<string>();
  iconRight = input<string>();
  size = input<'small' | 'medium' | 'large'>('medium');
  errorMessage = input<string>();
  successMessage = input<string>();
  valueChanged = output<string>();

  inputId = `glass-input-${nextId++}`;

  onInput(event: Event) {
    this.valueChanged.emit((event.target as HTMLInputElement).value);
  }
}
