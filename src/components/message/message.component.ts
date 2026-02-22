import { Component, ChangeDetectionStrategy, input, computed, signal } from '@angular/core';

@Component({
  selector: 'crsx-message',
  templateUrl: './message.component.html',
  styleUrls: ['./message.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MessageComponent {
  text = input<string>('');
  severity = input<'info' | 'success' | 'warning' | 'danger'>('info');
  icon = input<string>();
  showIcon = input<boolean>(true);
  closable = input<boolean>(false);

  isVisible = signal(true);

  iconClass = computed(() => {
    if(this.icon()) return this.icon();

    switch (this.severity()) {
      case 'success':
        return 'fa-solid fa-check-circle';
      case 'warning':
        return 'fa-solid fa-triangle-exclamation';
      case 'danger':
        return 'fa-solid fa-circle-xmark';
      case 'info':
      default:
        return 'fa-solid fa-circle-info';
    }
  });

  close() {
    this.isVisible.set(false);
  }
}
