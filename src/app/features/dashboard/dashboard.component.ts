import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { DataService } from '../../core/services/data.service';

@Component({
  selector: 'app-dashboard',
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
  ],
  template: `
    <div class="dashboard-container">
      <h1>Добро пожаловать, {{ dataService.currentUser().firstName }}!</h1>

      <!-- Stats Cards -->
      <div class="stats-grid">
        <mat-card class="stat-card">
          <mat-icon class="stat-icon teal">luggage</mat-icon>
          <div class="stat-content">
            <h3>{{ dataService.activeTours().length }}</h3>
            <p>Активные туры</p>
          </div>
        </mat-card>

        <mat-card class="stat-card">
          <mat-icon class="stat-icon yellow">description</mat-icon>
          <div class="stat-content">
            <h3>{{ dataService.documents().length }}</h3>
            <p>Документы</p>
          </div>
        </mat-card>

        <mat-card class="stat-card">
          <mat-icon class="stat-icon purple">chat</mat-icon>
          <div class="stat-content">
            <h3>{{ dataService.messages().length }}</h3>
            <p>Сообщения</p>
          </div>
        </mat-card>

        <mat-card class="stat-card">
          <mat-icon class="stat-icon green">public</mat-icon>
          <div class="stat-content">
            <h3>{{ dataService.totalCountries() }}</h3>
            <p>Стран посещено</p>
          </div>
        </mat-card>
      </div>

      <!-- Active Tours -->
      <div class="section">
        <div class="section-header">
          <h2>
            <mat-icon>flight_takeoff</mat-icon>
            Активные туры
          </h2>
          <a mat-button routerLink="/tours" color="primary">Смотреть все →</a>
        </div>

        <div class="tours-grid">
          @for (tour of dataService.activeTours(); track tour.id) {
            <mat-card class="tour-card filled-card" [routerLink]="['/tours', tour.id]">
              <img [src]="tour.image" [alt]="tour.destination" class="tour-image" />
              <mat-card-content>
                <div class="tour-header">
                  <h3>{{ tour.destination }}</h3>
                  <mat-chip [color]="dataService.statusConfig[tour.status].color">
                    {{ dataService.statusConfig[tour.status].label }}
                  </mat-chip>
                </div>
                <p class="hotel">{{ tour.hotel }}</p>
                <div class="tour-info">
                  <span>
                    <mat-icon>calendar_today</mat-icon>
                    {{ tour.startDate | date: 'dd.MM.yyyy' }} - {{ tour.endDate | date: 'dd.MM.yyyy' }}
                  </span>
                  <span class="price">{{ tour.price | number }} ₽</span>
                </div>
              </mat-card-content>
            </mat-card>
          }
        </div>
      </div>

      <!-- Recent Notifications -->
      <div class="section">
        <div class="section-header">
          <h2>
            <mat-icon>notifications</mat-icon>
            Последние уведомления
          </h2>
          <a mat-button routerLink="/notifications" color="primary">Смотреть все →</a>
        </div>

        <div class="notifications-list">
          @for (notification of dataService.notifications().slice(0, 3); track notification.id) {
            <mat-card class="notification-card" [class.unread]="!notification.read">
              <mat-icon [color]="getNotificationColor(notification.type)">
                {{ notification.icon }}
              </mat-icon>
              <div class="notification-content">
                <h4>{{ notification.title }}</h4>
                <p>{{ notification.message }}</p>
                <span class="notification-date">{{ notification.date | date: 'dd.MM.yyyy HH:mm' }}</span>
              </div>
              @if (!notification.read) {
                <div class="unread-indicator"></div>
              }
            </mat-card>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      max-width: 1400px;
      margin: 0 auto;
    }

    h1 {
      margin: 0 0 32px 0;
      font-size: 32px;
      font-weight: 600;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 24px;
      margin-bottom: 48px;
    }

    .stat-card {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 24px !important;
      cursor: default;

      .stat-icon {
        font-size: 48px;
        width: 48px;
        height: 48px;

        &.teal { color: #00A99D; }
        &.yellow { color: #FDB913; }
        &.purple { color: #9C27B0; }
        &.green { color: #4CAF50; }
      }

      .stat-content {
        h3 {
          margin: 0;
          font-size: 32px;
          font-weight: 600;
        }

        p {
          margin: 4px 0 0 0;
          color: var(--mat-sys-on-surface-variant);
        }
      }
    }

    .section {
      margin-bottom: 48px;
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;

      h2 {
        display: flex;
        align-items: center;
        gap: 12px;
        margin: 0;
        font-size: 24px;
        font-weight: 600;

        mat-icon {
          color: var(--brand-primary);
        }
      }
    }

    .tours-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 24px;
    }

    .tour-card {
      cursor: pointer;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      overflow: hidden;

      &:hover {
        transform: translateY(-4px);
      }

      .tour-image {
        width: 100%;
        height: 200px;
        object-fit: cover;
      }

      mat-card-content {
        padding: 16px !important;
      }

      .tour-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 12px;
        margin-bottom: 8px;

        h3 {
          margin: 0;
          font-size: 20px;
          font-weight: 600;
        }
      }

      .hotel {
        margin: 0 0 12px 0;
        color: var(--mat-sys-on-surface-variant);
      }

      .tour-info {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 14px;

        span {
          display: flex;
          align-items: center;
          gap: 4px;

          mat-icon {
            font-size: 18px;
            width: 18px;
            height: 18px;
          }
        }

        .price {
          font-size: 18px;
          font-weight: 600;
          color: var(--brand-primary);
        }
      }
    }

    .notifications-list {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .notification-card {
      display: flex;
      align-items: flex-start;
      gap: 16px;
      padding: 16px !important;
      position: relative;

      &.unread {
        background-color: var(--mat-sys-secondary-container);
      }

      > mat-icon {
        font-size: 32px;
        width: 32px;
        height: 32px;
      }

      .notification-content {
        flex: 1;

        h4 {
          margin: 0 0 4px 0;
          font-size: 16px;
          font-weight: 500;
        }

        p {
          margin: 0 0 8px 0;
          font-size: 14px;
          color: var(--mat-sys-on-surface-variant);
        }

        .notification-date {
          font-size: 12px;
          color: var(--mat-sys-on-surface-variant);
        }
      }

      .unread-indicator {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background-color: var(--brand-primary);
      }
    }

    @media (max-width: 768px) {
      h1 {
        font-size: 24px;
      }

      .stats-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .tours-grid {
        grid-template-columns: 1fr;
      }
    }
  `],
})
export class DashboardComponent {
  dataService = inject(DataService);

  getNotificationColor(type: string): 'primary' | 'accent' | 'warn' | undefined {
    switch (type) {
      case 'document':
        return 'primary';
      case 'payment':
        return 'warn';
      case 'info':
        return 'accent';
      default:
        return undefined;
    }
  }
}
