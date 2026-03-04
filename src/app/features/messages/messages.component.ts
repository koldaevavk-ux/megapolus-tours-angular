import { Component, inject, signal, ElementRef, ViewChild, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { DataService } from '../../core/services/data.service';

@Component({
  selector: 'app-messages',
  imports: [CommonModule, FormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule],
  template: `
    <div class="messages-container">
      <h1><mat-icon>chat</mat-icon> Чат с менеджером</h1>
      <mat-card class="chat-card">
        <div class="messages-list" #messagesList>
          @for (message of dataService.messages(); track message.id) {
            <div class="message" [class.my-message]="message.from === 'client'" [class.manager-message]="message.from === 'manager'">
              <div class="message-header">
                <strong>{{ message.fromName }}</strong>
                <span class="time">{{ formatTime(message.timestamp) }}</span>
              </div>
              <p>{{ message.text }}</p>
            </div>
          }
        </div>
        <div class="message-input">
          <mat-form-field appearance="outline" class="input-field">
            <mat-label>Введите сообщение...</mat-label>
            <input matInput [(ngModel)]="newMessage" (keyup.enter)="sendMessage()" />
          </mat-form-field>
          <button mat-fab color="primary" (click)="sendMessage()" [disabled]="!newMessage.trim()">
            <mat-icon>send</mat-icon>
          </button>
        </div>
      </mat-card>
    </div>
  `,
  styles: [`
    .messages-container { padding: 24px; max-width: 900px; margin: 0 auto; }
    h1 { display: flex; align-items: center; gap: 12px; margin: 0 0 24px 0; }
    h1 mat-icon { color: var(--mat-app-primary); }
    .chat-card { padding: 0; display: flex; flex-direction: column; height: calc(100vh - 200px); }
    .messages-list { flex: 1; overflow-y: auto; padding: 24px; display: flex; flex-direction: column; gap: 16px; }
    .message { max-width: 70%; padding: 12px 16px; border-radius: 12px; }
    .manager-message { background: var(--mat-app-surface-variant); align-self: flex-start; }
    .my-message { background: var(--mat-app-primary); color: white; align-self: flex-end; }
    .message-header { display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 12px; }
    .message p { margin: 0; line-height: 1.5; }
    .time { opacity: 0.7; }
    .message-input { display: flex; gap: 12px; padding: 16px; border-top: 1px solid var(--mat-app-outline); }
    .input-field { flex: 1; }
  `]
})
export class MessagesComponent implements AfterViewChecked {
  @ViewChild('messagesList') private messagesList!: ElementRef;
  dataService = inject(DataService);
  newMessage = '';
  private shouldScroll = false;

  ngAfterViewChecked() {
    if (this.shouldScroll) {
      this.scrollToBottom();
      this.shouldScroll = false;
    }
  }

  sendMessage(): void {
    const text = this.newMessage.trim();
    if (text) {
      this.dataService.sendMessage(text);
      this.newMessage = '';
      this.shouldScroll = true;
    }
  }

  formatTime(timestamp: string): string {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  }

  private scrollToBottom(): void {
    try {
      this.messagesList.nativeElement.scrollTop = this.messagesList.nativeElement.scrollHeight;
    } catch (err) {}
  }
}
