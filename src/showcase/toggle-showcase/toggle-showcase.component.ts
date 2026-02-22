import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabViewComponent } from '../../components/tab-view/tab-view.component';
import { TabComponent } from '../../components/tab/tab.component';
import { GroupComponent } from '../../components/group/group.component';
import { ToggleComponent } from '../../components/toggle/toggle.component';
import { CodeComponent } from '../../components/code/code.component';

@Component({
  selector: 'crsx-toggle-showcase',
  templateUrl: './toggle-showcase.component.html',
  styleUrls: ['./toggle-showcase.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TabViewComponent, TabComponent, GroupComponent, ToggleComponent, CodeComponent]
})
export class ToggleShowcaseComponent {
  toggleState = signal(true);

  toggleCodeExample = signal<string>(`<!-- Sized Toggle -->
<crsx-toggle [(isChecked)]="toggleState" size="large"></crsx-toggle>

<!-- Custom Colors -->
<crsx-toggle [(isChecked)]="toggleState" onColor="#22c55e"></crsx-toggle>`);
}
