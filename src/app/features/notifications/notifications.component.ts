import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { DataService } from '../../core/services/data.service';

@Component({
  selector: 'app-notifications',
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatChipsModule],
  template: `
    <div class="notifications-container">
      <div class="header">
        <h1><mat-icon>notifications</mat-icon> Уведомления</h1>
        <button mat-button color="primary" (click)="markAllAsRead()">
          <mat-icon>done_all</mat-icon> Отметить все как прочитанные
        </button>
      </div>
      <div class="notifications-list">
        @for (notification of dataService.notifications(); track notification.id) {
          <mat-card class="notification-card" [class.unread]="!notification.read" (click)="markAsRead(notification.id)">
            <mat-icon class="notification-icon" [class]="'icon-' + notification.type">{{ notification.icon }}</mat-icon>
            <div class="notification-content">
              <h3>{{ notification.title }}</h3>
              <p>{{ notification.message }}</p>
              <span class="time">{{ formatDate(notification.date) }}</span>
            </div>
            @if (!notification.read) {
              <div class="unread-badge"></div>
            }
          </mat-card>
        } @empty {
          <div class="empty-state">
            <mat-icon>notifications_off</mat-icon>
            <p>Нет уведомлений</p>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .notifications-container { padding: 24px; max-width: 900px; margin: 0 auto; }
    .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
    h1 { display: flex; align-items: center; gap: 12px; margin: 0; }
    h1 mat-icon { color: var(--mat-app-primary); }
    .notifications-list { display: flex; flex-direction: column; gap: 16px; }
    .notification-card { cursor: pointer; position: relative; padding: 20px; display: flex; gap: 16px; transition: background 0.2s; }
    .notification-card:hover { background: var(--mat-app-surface-variant); }
    .notification-card.unread { background: var(--mat-app-primary-container); }
    .notification-icon { font-size: 40px; width: 40px; height: 40px; }
    .icon-document { color: #1976d2; }
    .icon-payment { color: #f57c00; }
    .icon-info { color: #0288d1; }
    .icon-promo { color: #388e3c; }
    .notification-content { flex: 1; }
    .notification-content h3 { margin: 0 0 8px 0; font-size: 16px; }
    .notification-content p { margin: 0 0 8px 0; color: var(--mat-app-on-surface-variant); }
    .time { font-size: 12px; color: var(--mat-app-on-surface-variant); }
    .unread-badge { width: 12px; height: 12px; border-radius: 50%; background: var(--mat-app-primary); }
    .empty-state { text-align: center; padding: 64px; }
    .empty-state mat-icon { font-size: 64px; width: 64px; height: 64px; color: var(--mat-app-on-surface-variant); }
  `]
})
export class NotificationsComponent {
  dataService = inject(DataService);

  markAsRead(id: number): void {
    this.dataService.markNotificationAsRead(id);
  }

  markAllAsRead(): void {
    this.dataService.markAllNotificationsAsRead();
  }

  formatDate(date: string): string {
    const d = new Date(date);
    const now = new Date();
    const diffMs = now.getTime() - d.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 60) return `${diffMins} мин назад`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours} ч назад`;
    return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' });
  }
}
