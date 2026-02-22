import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabViewComponent } from '../../components/tab-view/tab-view.component';
import { TabComponent } from '../../components/tab/tab.component';
import { GroupComponent } from '../../components/group/group.component';
import { ButtonComponent } from '../../components/button/button.component';
import { ModalComponent } from '../../components/modal/modal.component';
import { CodeComponent } from '../../components/code/code.component';

@Component({
  selector: 'crsx-modal-showcase',
  templateUrl: './modal-showcase.component.html',
  styleUrls: ['./modal-showcase.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TabViewComponent, TabComponent, GroupComponent, ButtonComponent, ModalComponent, CodeComponent]
})
export class ModalShowcaseComponent {
  isModalOpen = signal(false);
  isModalLoadingOpen = signal(false);

  modalCodeExample = signal<string>(`<crsx-modal
  [(isOpen)]="isModalOpen"
  title="My Modal"
  width="50rem"
  [showCloseButton]="true"
  [closeOnEscape]="true"
  [closeOnBackdropClick]="true">
  <p>Modal content goes here.</p>
</crsx-modal>`);
}
