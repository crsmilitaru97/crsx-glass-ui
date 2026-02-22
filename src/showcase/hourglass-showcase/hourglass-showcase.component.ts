import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabViewComponent } from '../../components/tab-view/tab-view.component';
import { TabComponent } from '../../components/tab/tab.component';
import { GroupComponent } from '../../components/group/group.component';
import { HourglassComponent } from '../../components/hourglass/hourglass.component';
import { CodeComponent } from '../../components/code/code.component';

@Component({
  selector: 'crsx-hourglass-showcase',
  templateUrl: './hourglass-showcase.component.html',
  styleUrls: ['./hourglass-showcase.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TabViewComponent, TabComponent, GroupComponent, HourglassComponent, CodeComponent]
})
export class HourglassShowcaseComponent {
  hourglassCodeExample = signal<string>(`<crsx-hourglass 
  size="large"
  sandColor="#e6db74"
  frameColor="#94a3b8"
  glassColor="rgba(200, 200, 255, 0.1)">
</crsx-hourglass>`);
}
