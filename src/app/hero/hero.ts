import { Component, inject, signal, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatService, ChatMessage } from '../chat';

@Component({
  selector: 'app-hero',
  imports: [CommonModule, FormsModule],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  chat = inject(ChatService);
  inputText = signal('');
  conversationOpen = signal(false);

  suggestions = [
    '¿Por qué ahorrar para pensión?',
    '¿Cómo invertir mi dinero?',
    '¿Qué son las cesantías?',
  ];

  async send(text?: string) {
    const q = (text || this.inputText()).trim();
    if (!q || this.chat.busy()) return;
    this.inputText.set('');
    this.conversationOpen.set(true);
    await this.chat.sendMessage(q);
  }

  onKeydown(event: KeyboardEvent) {
    if (event.key === 'Enter') this.send();
  }

  get messages() { return this.chat.messages(); }
}
