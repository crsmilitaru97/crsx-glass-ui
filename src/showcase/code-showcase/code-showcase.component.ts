import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabViewComponent } from '../../components/tab-view/tab-view.component';
import { TabComponent } from '../../components/tab/tab.component';
import { GroupComponent } from '../../components/group/group.component';
import { SwitchComponent, SwitchSelection } from '../../components/switch/switch.component';
import { CodeComponent } from '../../components/code/code.component';

@Component({
  selector: 'crsx-code-showcase',
  templateUrl: './code-showcase.component.html',
  styleUrls: ['./code-showcase.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TabViewComponent, TabComponent, GroupComponent, SwitchComponent, CodeComponent]
})
export class CodeShowcaseComponent {
  codeComponentCodeExample = signal<string>(`<!-- Editable -->
<crsx-code 
  [(code)]="myCode"
  fontSize="1rem"
  fontFamily="'Fira Code', monospace"
  padding="1.5rem">
</crsx-code>`);

  tsEditableCode = signal<string>(`import { Component, signal } from '@angular/core';

@Component({
  selector: 'my-app',
  template: \`<h1>Counter: {{ count() }}</h1>\`,
})
export class AppComponent {
  count = signal(0);
}`);
  htmlEditableCode = signal<string>(`<crsx-card>
  <h4>Card Title</h4>
  @if (isVisible()) {
    <p>This content is visible.</p>
  }
</crsx-card>`);
  codeExampleSwitchSelection = signal<SwitchSelection>('left');
  readonlyCodeExample = signal<string>(`/* This is a read-only code block */
.my-class {
  color: var(--primary-color);
  font-weight: bold;
  border-radius: var(--border-radius-sm);
}`);

  onCodeExampleSwitchChange(selection: SwitchSelection) {
    this.codeExampleSwitchSelection.set(selection);
  }
}
