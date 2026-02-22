import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabViewComponent } from '../../components/tab-view/tab-view.component';
import { TabComponent } from '../../components/tab/tab.component';
import { GroupComponent } from '../../components/group/group.component';
import { SwitchComponent, SwitchSelection } from '../../components/switch/switch.component';
import { CodeComponent } from '../../components/code/code.component';

@Component({
  selector: 'crsx-switch-showcase',
  templateUrl: './switch-showcase.component.html',
  styleUrls: ['./switch-showcase.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TabViewComponent, TabComponent, GroupComponent, SwitchComponent, CodeComponent]
})
export class SwitchShowcaseComponent {
  selectedSwitch = signal<SwitchSelection>('left');

  switchCodeExample = signal<string>(`<crsx-switch 
  leftLabel="Monthly" 
  rightLabel="Yearly"
  size="large"
  [(selection)]="planSelection">
</crsx-switch>`);

  onSwitchChange(selection: SwitchSelection) {
    this.selectedSwitch.set(selection);
  }
}
