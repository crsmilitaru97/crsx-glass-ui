import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabViewComponent } from '../../components/tab-view/tab-view.component';
import { TabComponent } from '../../components/tab/tab.component';
import { GroupComponent } from '../../components/group/group.component';
import { CodeComponent } from '../../components/code/code.component';

@Component({
  selector: 'crsx-tab-view-showcase',
  templateUrl: './tab-view-showcase.component.html',
  styleUrls: ['./tab-view-showcase.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TabViewComponent, TabComponent, GroupComponent, CodeComponent]
})
export class TabViewShowcaseComponent {
  tabViewCodeExample = signal<string>(`<crsx-tab-view tabPadding="1rem 2rem">
  <crsx-tab title="Profile">...</crsx-tab>
  <crsx-tab title="Settings">...</crsx-tab>
</crsx-tab-view>`);
}
