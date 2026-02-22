import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabViewComponent } from '../../components/tab-view/tab-view.component';
import { TabComponent } from '../../components/tab/tab.component';
import { GroupComponent } from '../../components/group/group.component';
import { InputComponent } from '../../components/input/input.component';
import { CodeComponent } from '../../components/code/code.component';

@Component({
  selector: 'crsx-input-showcase',
  templateUrl: './input-showcase.component.html',
  styleUrls: ['./input-showcase.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TabViewComponent, TabComponent, GroupComponent, InputComponent, CodeComponent]
})
export class InputShowcaseComponent {
  inputCodeExample = signal<string>(`<!-- Input with error state -->
<crsx-input 
  label="Email Address" 
  placeholder="Enter your email" 
  iconLeft="fa-solid fa-envelope"
  errorMessage="Please enter a valid email.">
</crsx-input>

<!-- Different sizes -->
<crsx-input size="small" placeholder="Small input"></crsx-input>
<crsx-input size="large" placeholder="Large input"></crsx-input>`);
}
