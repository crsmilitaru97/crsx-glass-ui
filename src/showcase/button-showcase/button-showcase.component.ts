import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabViewComponent } from '../../components/tab-view/tab-view.component';
import { TabComponent } from '../../components/tab/tab.component';
import { GroupComponent } from '../../components/group/group.component';
import { ButtonComponent } from '../../components/button/button.component';
import { CodeComponent } from '../../components/code/code.component';

@Component({
  selector: 'crsx-button-showcase',
  templateUrl: './button-showcase.component.html',
  styleUrls: ['./button-showcase.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TabViewComponent, TabComponent, GroupComponent, ButtonComponent, CodeComponent]
})
export class ButtonShowcaseComponent {
  buttonCodeExample = signal<string>(`<!-- Full Example -->
<crsx-button 
  severity="success" 
  icon="fa-solid fa-download" 
  size="large"
  variant="outline"
  iconPosition="right"
  [fullWidth]="false"
  [loading]="isLoading" 
  [disabled]="isDisabled">
  Download File
</crsx-button>`);
}
