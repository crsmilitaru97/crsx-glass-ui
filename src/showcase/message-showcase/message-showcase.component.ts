import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabViewComponent } from '../../components/tab-view/tab-view.component';
import { TabComponent } from '../../components/tab/tab.component';
import { GroupComponent } from '../../components/group/group.component';
import { MessageComponent } from '../../components/message/message.component';
import { CodeComponent } from '../../components/code/code.component';

@Component({
  selector: 'crsx-message-showcase',
  templateUrl: './message-showcase.component.html',
  styleUrls: ['./message-showcase.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TabViewComponent, TabComponent, GroupComponent, MessageComponent, CodeComponent]
})
export class MessageShowcaseComponent {
  messageCodeExample = signal<string>(`<crsx-message 
  severity="info" 
  text="This is a closable message."
  icon="fa-solid fa-bell"
  [showIcon]="true"
  [closable]="true">
</crsx-message>`);
}
