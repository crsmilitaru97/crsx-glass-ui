import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabViewComponent } from '../../components/tab-view/tab-view.component';
import { TabComponent } from '../../components/tab/tab.component';
import { GroupComponent } from '../../components/group/group.component';
import { DropdownComponent } from '../../components/dropdown/dropdown.component';
import { CodeComponent } from '../../components/code/code.component';

@Component({
  selector: 'crsx-dropdown-showcase',
  templateUrl: './dropdown-showcase.component.html',
  styleUrls: ['./dropdown-showcase.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TabViewComponent, TabComponent, GroupComponent, DropdownComponent, CodeComponent]
})
export class DropdownShowcaseComponent {
  dropdownOptions = ['Profile', 'Settings', 'Billing', 'Log Out'];
  selectedDropdownItem = signal<string | undefined>('Profile');
  selectedDropdownItems = signal<string[]>(['Settings', 'Billing']);

  dropdownCodeExample = signal<string>(`<!-- Dropdown with Filtering -->
<crsx-dropdown
  label="Permissions"
  [options]="dropdownOptions"
  [multiple]="true"
  [filter]="true"
  emptyMessage="No permissions found"
  panelMaxHeight="150px"
  [showClear]="true"
  [(selection)]="selectedPermissions">
</crsx-dropdown>`);

  onDropdownChange(selection: string | string[]): void {
    if (typeof selection === 'string') {
      this.selectedDropdownItem.set(selection);
    }
  }

  onMultiSelectDropdownChange(selection: string | string[]): void {
    if (Array.isArray(selection)) {
      this.selectedDropdownItems.set(selection);
    }
  }
}
