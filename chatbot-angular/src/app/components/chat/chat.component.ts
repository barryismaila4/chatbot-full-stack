// src/app/components/chat/chat.component.ts
import { Component } from '@angular/core';
import { ChatService } from '../../services/chat.service';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})
export class ChatComponent {
  question = '';
  answer = '';
  loading = false;

  constructor(private chatService: ChatService) {}

  sendQuestion(): void {
    if (!this.question.trim()) {
      this.answer = "Please enter a question.";
      return;
    }

    this.loading = true;
    this.answer = 'Thinking...';

    this.chatService.askQuestion(this.question).subscribe({
      next: (res) => {
        this.answer = res.answer;
        this.loading = false;
      },
      error: (err) => {
        this.answer = `Error: ${err.message}`;
        this.loading = false;
      }
    });
  }
}