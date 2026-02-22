import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabViewComponent } from '../../components/tab-view/tab-view.component';
import { TabComponent } from '../../components/tab/tab.component';
import { GroupComponent } from '../../components/group/group.component';
import { ChatComponent, ChatMessage } from '../../components/chat/chat.component';
import { CodeComponent } from '../../components/code/code.component';

@Component({
  selector: 'crsx-chat-showcase',
  templateUrl: './chat-showcase.component.html',
  styleUrls: ['./chat-showcase.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TabViewComponent, TabComponent, GroupComponent, ChatComponent, CodeComponent]
})
export class ChatShowcaseComponent {
  chatInitialMessages: ChatMessage[] = [
    { sender: 'bot', text: 'Welcome to the demo chat! This is an initial message.' },
  ];

  chatCodeExample = signal<string>(`<crsx-chat
  title="Support Chat"
  placeholder="Ask a question..."
  sendIcon="fa-solid fa-arrow-up"
  botAvatar="https://picsum.photos/id/10/200/200"
  userAvatar="https://picsum.photos/id/355/200/200"
  [initialMessages]="initialMessages">
</crsx-chat>`);
}
