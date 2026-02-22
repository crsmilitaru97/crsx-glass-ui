import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabViewComponent } from '../../components/tab-view/tab-view.component';
import { TabComponent } from '../../components/tab/tab.component';
import { GroupComponent } from '../../components/group/group.component';
import { CardComponent } from '../../components/card/card.component';
import { InputComponent } from '../../components/input/input.component';
import { ButtonComponent } from '../../components/button/button.component';
import { CodeComponent } from '../../components/code/code.component';

@Component({
  selector: 'crsx-card-showcase',
  templateUrl: './card-showcase.component.html',
  styleUrls: ['./card-showcase.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TabViewComponent, TabComponent, GroupComponent, CardComponent, InputComponent, ButtonComponent, CodeComponent]
})
export class CardShowcaseComponent {
  cardCodeExample = signal<string>(`<!-- Normal Card -->
<crsx-card title="Card Title" subtitle="An optional subtitle">
  <p>Card content goes here.</p>
</crsx-card>

<!-- Custom Padding -->
<crsx-card padding="2.5rem">
  <p>This card has more padding.</p>
</crsx-card>`);
}
