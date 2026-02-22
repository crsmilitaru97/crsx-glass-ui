import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabViewComponent } from '../../components/tab-view/tab-view.component';
import { TabComponent } from '../../components/tab/tab.component';
import { GroupComponent } from '../../components/group/group.component';
import { ColorPickerComponent } from '../../components/color-picker/color-picker.component';
import { CodeComponent } from '../../components/code/code.component';

@Component({
  selector: 'crsx-color-picker-showcase',
  templateUrl: './color-picker-showcase.component.html',
  styleUrls: ['./color-picker-showcase.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TabViewComponent, TabComponent, GroupComponent, ColorPickerComponent, CodeComponent]
})
export class ColorPickerShowcaseComponent {
  selectedColor = signal('#6366f1');

  colorPickerCodeExample = signal<string>(`<crsx-color-picker 
  label="Accent Color" 
  size="large"
  [(value)]="accentColor">
</crsx-color-picker>`);
}
