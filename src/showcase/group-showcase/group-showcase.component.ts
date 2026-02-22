import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabViewComponent } from '../../components/tab-view/tab-view.component';
import { TabComponent } from '../../components/tab/tab.component';
import { GroupComponent } from '../../components/group/group.component';
import { CodeComponent } from '../../components/code/code.component';

@Component({
  selector: 'crsx-group-showcase',
  templateUrl: './group-showcase.component.html',
  styleUrls: ['./group-showcase.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TabViewComponent, TabComponent, GroupComponent, CodeComponent]
})
export class GroupShowcaseComponent {
  groupCodeExample = signal<string>(`<crsx-group label="Collapsible Group" [toggleable]="true" [collapsed]="false">
  <p>This content can be hidden.</p>
</crsx-group>`);
}
