import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabViewComponent } from '../../components/tab-view/tab-view.component';
import { TabComponent } from '../../components/tab/tab.component';
import { GroupComponent } from '../../components/group/group.component';
import { SpinnerComponent } from '../../components/spinner/spinner.component';
import { CodeComponent } from '../../components/code/code.component';

@Component({
  selector: 'crsx-spinner-showcase',
  templateUrl: './spinner-showcase.component.html',
  styleUrls: ['./spinner-showcase.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TabViewComponent, TabComponent, GroupComponent, SpinnerComponent, CodeComponent]
})
export class SpinnerShowcaseComponent {
  spinnerCodeExample = signal<string>(`<crsx-spinner size="large" color="#f59e0b" thickness="8px"></crsx-spinner>`);
}
