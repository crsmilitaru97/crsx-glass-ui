import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';

@Component({
  selector: 'crsx-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'onEscapeKey()',
  },
})
export class ModalComponent {
  isOpen = input<boolean>(false);
  title = input<string>('');
  loading = input<boolean>(false);
  disabled = input<boolean>(false);
  showCloseButton = input<boolean>(true);
  closeOnEscape = input<boolean>(true);
  closeOnBackdropClick = input<boolean>(true);
  width = input<string>();
  isOpenChange = output<boolean>();

  onBackdropClick(): void {
    if (this.closeOnBackdropClick()) {
      this.closeModal();
    }
  }

  closeModal(): void {
    if (this.disabled()) return;
    this.isOpenChange.emit(false);
  }

  onEscapeKey(): void {
    if (this.isOpen() && this.closeOnEscape()) {
      this.closeModal();
    }
  }
}
