import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabViewComponent } from '../../components/tab-view/tab-view.component';
import { TabComponent } from '../../components/tab/tab.component';
import { GroupComponent } from '../../components/group/group.component';
import { CheckboxComponent } from '../../components/checkbox/checkbox.component';
import { CodeComponent } from '../../components/code/code.component';

@Component({
  selector: 'crsx-checkbox-showcase',
  templateUrl: './checkbox-showcase.component.html',
  styleUrls: ['./checkbox-showcase.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TabViewComponent, TabComponent, GroupComponent, CheckboxComponent, CodeComponent]
})
export class CheckboxShowcaseComponent {
  checkboxState = signal(true);

  checkboxCodeExample = signal<string>(`<!-- In component.ts -->
<crsx-checkbox 
  label="Accept terms and conditions" 
  [(isChecked)]="termsAccepted"
  size="large"
  boxColor="#f97316">
</crsx-checkbox>`);
}
