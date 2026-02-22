import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabViewComponent } from '../../components/tab-view/tab-view.component';
import { TabComponent } from '../../components/tab/tab.component';
import { GroupComponent } from '../../components/group/group.component';
import { ProgressComponent } from '../../components/progress/progress.component';
import { CodeComponent } from '../../components/code/code.component';

@Component({
  selector: 'crsx-progress-showcase',
  templateUrl: './progress-showcase.component.html',
  styleUrls: ['./progress-showcase.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TabViewComponent, TabComponent, GroupComponent, ProgressComponent, CodeComponent]
})
export class ProgressShowcaseComponent {
  progressCodeExample = signal<string>(`<crsx-progress 
  [value]="75"
  height="1rem"
  trackColor="rgba(0,0,0,0.4)">
</crsx-progress>`);
}
