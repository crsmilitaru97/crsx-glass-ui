import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';

export type SwitchSelection = 'left' | 'right';

@Component({
  selector: 'crsx-switch',
  templateUrl: './switch.component.html',
  styleUrls: ['./switch.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SwitchComponent {
  leftLabel = input.required<string>();
  rightLabel = input.required<string>();
  loading = input<boolean>(false);
  disabled = input<boolean>(false);
  selection = input<SwitchSelection>('left');
  size = input<'small' | 'medium'>('medium');
  selectionChange = output<SwitchSelection>();

  toggle(): void {
    if (this.loading() || this.disabled()) return;
    const newSelection = this.selection() === 'left' ? 'right' : 'left';
    this.selectionChange.emit(newSelection);
  }
}
