import { Component, ChangeDetectionStrategy, input, signal, viewChild, ElementRef, afterNextRender, inject, Injector, effect } from '@angular/core';
import { AvatarComponent } from '../avatar/avatar.component';

export interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
}

@Component({
  selector: 'crsx-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AvatarComponent]
})
export class ChatComponent {
  loading = input<boolean>(false);
  disabled = input<boolean>(false);
  title = input<string>('Chat');
  placeholder = input<string>('Type a message...');
  sendIcon = input<string>('fa-solid fa-paper-plane');
  initialMessages = input<ChatMessage[]>([]);
  botAvatar = input<string>();
  userAvatar = input<string>();

  messages = signal<ChatMessage[]>([]);
  newMessage = signal('');
  isBotTyping = signal(false);

  private messagesViewRef = viewChild<ElementRef>('messagesView');
  private injector = inject(Injector);

  constructor() {
    effect(() => {
      const initial = this.initialMessages();
      this.messages.set(initial.length > 0 ? [...initial] : [{ sender: 'bot', text: 'Hello! How can I help you today?' }]);
    }, { allowSignalWrites: true });

    afterNextRender(() => {
        this.scrollToBottom();
    }, { injector: this.injector });
  }

  sendMessage(): void {
    const text = this.newMessage().trim();
    if (!text || this.loading() || this.disabled() || this.isBotTyping()) return;

    this.messages.update(msgs => [...msgs, { sender: 'user', text }]);
    this.newMessage.set('');
    this.scrollToBottom();

    this.isBotTyping.set(true);
    setTimeout(() => {
      const botResponse = "This is a simulated response. The actual bot logic would be implemented on a server.";
      this.messages.update(msgs => [...msgs, { sender: 'bot', text: botResponse }]);
      this.isBotTyping.set(false);
      this.scrollToBottom();
    }, 1500);
  }

  onInput(event: Event): void {
    this.newMessage.set((event.target as HTMLInputElement).value);
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }
  
  private scrollToBottom(): void {
    afterNextRender(() => {
      try {
        const element = this.messagesViewRef()?.nativeElement;
        if (element) {
            element.scrollTop = element.scrollHeight;
        }
      } catch (err) {
        console.error('Error scrolling to bottom:', err);
      }
    }, { injector: this.injector });
  }
}
