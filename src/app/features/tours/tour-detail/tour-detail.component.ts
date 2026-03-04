import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { DataService } from '../../../core/services/data.service';
import { Tour } from '../../../core/models';

@Component({
  selector: 'app-tour-detail',
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatDividerModule,
    MatProgressBarModule,
    MatTabsModule,
  ],
  template: `
    <div class="tour-detail-container">
      @if (tour()) {
        <!-- Header with Back Button -->
        <div class="header">
          <button mat-icon-button (click)="goBack()">
            <mat-icon>arrow_back</mat-icon>
          </button>
          <h1>{{ tour()!.destination }}</h1>
        </div>

        <!-- Hero Image -->
        <mat-card class="hero-card">
          <div class="hero-image" [style.background-image]="'url(' + tour()!.imageUrl + ')'">
            <div class="overlay">
              <div class="status-badge" [class]="getStatusClass(tour()!.status)">
                <mat-icon>{{ getStatusIcon(tour()!.status) }}</mat-icon>
                {{ getStatusText(tour()!.status) }}
              </div>
            </div>
          </div>
        </mat-card>

        <!-- Main Content -->
        <div class="content-grid">
          <!-- Left Column: Tour Info -->
          <div class="left-column">
            <mat-card class="info-card">
              <mat-card-header>
                <mat-card-title>Информация о туре</mat-card-title>
              </mat-card-header>
              <mat-card-content>
                <div class="info-row">
                  <mat-icon>hotel</mat-icon>
                  <div class="info-content">
                    <span class="label">Отель</span>
                    <span class="value">{{ tour()!.hotel }}</span>
                  </div>
                </div>
                <mat-divider />
                
                <div class="info-row">
                  <mat-icon>calendar_today</mat-icon>
                  <div class="info-content">
                    <span class="label">Даты</span>
                    <span class="value">{{ formatDate(tour()!.startDate) }} - {{ formatDate(tour()!.endDate) }}</span>
                  </div>
                </div>
                <mat-divider />
                
                <div class="info-row">
                  <mat-icon>nights_stay</mat-icon>
                  <div class="info-content">
                    <span class="label">Ночей</span>
                    <span class="value">{{ tour()!.nights }}</span>
                  </div>
                </div>
                <mat-divider />
                
                <div class="info-row">
                  <mat-icon>people</mat-icon>
                  <div class="info-content">
                    <span class="label">Туристы</span>
                    <span class="value">{{ tour()!.travelers }}</span>
                  </div>
                </div>
                <mat-divider />
                
                <div class="info-row">
                  <mat-icon>restaurant</mat-icon>
                  <div class="info-content">
                    <span class="label">Питание</span>
                    <span class="value">{{ getMealType(tour()!.meal) }}</span>
                  </div>
                </div>
                <mat-divider />
                
                <div class="info-row">
                  <mat-icon>airport_shuttle</mat-icon>
                  <div class="info-content">
                    <span class="label">Трансфер</span>
                    <span class="value">{{ tour()!.transfer ? 'Включен' : 'Не включен' }}</span>
                  </div>
                </div>
                <mat-divider />
                
                <div class="info-row">
                  <mat-icon>confirmation_number</mat-icon>
                  <div class="info-content">
                    <span class="label">Номер брони</span>
                    <span class="value">{{ tour()!.bookingNumber }}</span>
                  </div>
                </div>
              </mat-card-content>
            </mat-card>

            <!-- Payment Info -->
            <mat-card class="payment-card">
              <mat-card-header>
                <mat-card-title>Финансовая информация</mat-card-title>
              </mat-card-header>
              <mat-card-content>
                <div class="payment-summary">
                  <div class="payment-row total">
                    <span class="label">Общая стоимость:</span>
                    <span class="value">{{ tour()!.price.toLocaleString('ru-RU') }} ₽</span>
                  </div>
                  <div class="payment-row paid">
                    <span class="label">Оплачено:</span>
                    <span class="value success">{{ tour()!.paid.toLocaleString('ru-RU') }} ₽</span>
                  </div>
                  <mat-divider />
                  <div class="payment-row remaining">
                    <span class="label">К оплате:</span>
                    <span class="value" [class.warning]="tour()!.remaining > 0">
                      {{ tour()!.remaining.toLocaleString('ru-RU') }} ₽
                    </span>
                  </div>
                </div>
                
                @if (tour()!.remaining > 0) {
                  <mat-progress-bar 
                    mode="determinate" 
                    [value]="paymentProgress()"
                    class="payment-progress"
                  />
                  <p class="progress-text">Оплачено {{ paymentProgress() }}%</p>
                }
                
                @if (tour()!.status === 'awaiting_payment') {
                  <button mat-raised-button color="primary" class="pay-button">
                    <mat-icon>payment</mat-icon>
                    Оплатить {{ tour()!.remaining.toLocaleString('ru-RU') }} ₽
                  </button>
                }
              </mat-card-content>
            </mat-card>
          </div>

          <!-- Right Column: Tabs -->
          <div class="right-column">
            <mat-card class="tabs-card">
              <mat-tab-group>
                <mat-tab label="Описание">
                  <div class="tab-content">
                    <h3>О туре</h3>
                    <p>{{ tour()!.description }}</p>
                    
                    <h3>Что включено</h3>
                    <ul class="features-list">
                      <li><mat-icon>check_circle</mat-icon> Проживание в отеле {{ tour()!.hotel }}</li>
                      <li><mat-icon>check_circle</mat-icon> Питание: {{ getMealType(tour()!.meal) }}</li>
                      @if (tour()!.transfer) {
                        <li><mat-icon>check_circle</mat-icon> Трансфер аэропорт-отель-аэропорт</li>
                      }
                      <li><mat-icon>check_circle</mat-icon> Медицинская страховка</li>
                      <li><mat-icon>check_circle</mat-icon> Поддержка 24/7</li>
                    </ul>
                  </div>
                </mat-tab>
                
                <mat-tab label="Документы">
                  <div class="tab-content">
                    <h3>Документы по туру</h3>
                    <div class="documents-list">
                      @for (doc of relatedDocuments(); track doc.id) {
                        <div class="document-item">
                          <mat-icon>{{ getDocIcon(doc.type) }}</mat-icon>
                          <div class="doc-info">
                            <span class="doc-name">{{ doc.name }}</span>
                            <span class="doc-date">{{ formatDate(doc.date) }}</span>
                          </div>
                          <button mat-icon-button color="primary">
                            <mat-icon>download</mat-icon>
                          </button>
                        </div>
                      }
                      @if (relatedDocuments().length === 0) {
                        <p class="empty-state">Документы пока не загружены</p>
                      }
                    </div>
                  </div>
                </mat-tab>
                
                <mat-tab label="Контакты">
                  <div class="tab-content">
                    <h3>Ваш менеджер</h3>
                    <div class="manager-info">
                      <div class="manager-avatar">
                        <mat-icon>person</mat-icon>
                      </div>
                      <div class="manager-details">
                        <h4>Анна Иванова</h4>
                        <p class="manager-role">Персональный менеджер</p>
                        <div class="contact-methods">
                          <button mat-stroked-button>
                            <mat-icon>phone</mat-icon>
                            +7 (495) 123-45-67
                          </button>
                          <button mat-stroked-button>
                            <mat-icon>email</mat-icon>
                            anna.ivanova@megapolus.ru
                          </button>
                          <button mat-raised-button color="primary" routerLink="/messages">
                            <mat-icon>chat</mat-icon>
                            Написать в чат
                          </button>
                        </div>
                      </div>
                    </div>
                    
                    <mat-divider />
                    
                    <h3>Экстренные контакты</h3>
                    <div class="emergency-contacts">
                      <div class="contact-item">
                        <mat-icon>support_agent</mat-icon>
                        <div>
                          <strong>Служба поддержки 24/7</strong>
                          <p>+7 (495) 123-45-67</p>
                        </div>
                      </div>
                      <div class="contact-item">
                        <mat-icon>local_hospital</mat-icon>
                        <div>
                          <strong>Страховая компания</strong>
                          <p>+7 (800) 555-35-35</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </mat-tab>
              </mat-tab-group>
            </mat-card>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="action-buttons">
          @if (tour()!.status === 'booked' || tour()!.status === 'awaiting_payment') {
            <button mat-stroked-button color="warn">
              <mat-icon>cancel</mat-icon>
              Отменить бронирование
            </button>
          }
          <button mat-stroked-button routerLink="/documents">
            <mat-icon>folder</mat-icon>
            Все документы
          </button>
          <button mat-raised-button color="primary" routerLink="/messages">
            <mat-icon>question_answer</mat-icon>
            Задать вопрос
          </button>
        </div>
      } @else {
        <div class="loading-state">
          <mat-icon>flight_takeoff</mat-icon>
          <p>Загрузка информации о туре...</p>
        </div>
      }
    </div>
  `,
  styles: [`
    .tour-detail-container {
      padding: 24px;
      max-width: 1400px;
      margin: 0 auto;
    }

    .header {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 24px;

      h1 {
        margin: 0;
        font-size: 2rem;
        font-weight: 500;
      }
    }

    .hero-card {
      margin-bottom: 24px;
      padding: 0;
      overflow: hidden;
    }

    .hero-image {
      height: 400px;
      background-size: cover;
      background-position: center;
      position: relative;

      .overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(to bottom, transparent 60%, rgba(0,0,0,0.7));
        display: flex;
        align-items: flex-end;
        padding: 24px;
      }

      .status-badge {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 12px 24px;
        border-radius: 24px;
        font-weight: 500;
        font-size: 14px;
        
        mat-icon {
          font-size: 20px;
          width: 20px;
          height: 20px;
        }

        &.booked {
          background: #2196F3;
          color: white;
        }

        &.awaiting-payment {
          background: #FF9800;
          color: white;
        }

        &.paid {
          background: #4CAF50;
          color: white;
        }

        &.travelling {
          background: #9C27B0;
          color: white;
        }

        &.completed {
          background: #757575;
          color: white;
        }

        &.cancelled {
          background: #F44336;
          color: white;
        }
      }
    }

    .content-grid {
      display: grid;
      grid-template-columns: 400px 1fr;
      gap: 24px;
      margin-bottom: 24px;

      @media (max-width: 1024px) {
        grid-template-columns: 1fr;
      }
    }

    .info-card {
      margin-bottom: 24px;

      .info-row {
        display: flex;
        align-items: flex-start;
        gap: 16px;
        padding: 16px 0;

        mat-icon {
          color: var(--mat-app-primary);
          margin-top: 2px;
        }

        .info-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 4px;

          .label {
            font-size: 12px;
            color: var(--mat-app-on-surface-variant);
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }

          .value {
            font-size: 16px;
            font-weight: 500;
          }
        }
      }
    }

    .payment-card {
      .payment-summary {
        margin-bottom: 16px;

        .payment-row {
          display: flex;
          justify-content: space-between;
          padding: 12px 0;

          &.total {
            font-size: 14px;
            color: var(--mat-app-on-surface-variant);
          }

          &.paid .value {
            color: #4CAF50;
            font-weight: 500;
          }

          &.remaining {
            font-size: 18px;
            font-weight: 600;
            padding-top: 16px;

            .value.warning {
              color: #FF9800;
            }
          }
        }
      }

      .payment-progress {
        margin: 16px 0 8px;
        height: 8px;
        border-radius: 4px;
      }

      .progress-text {
        text-align: center;
        font-size: 14px;
        color: var(--mat-app-on-surface-variant);
        margin-bottom: 16px;
      }

      .pay-button {
        width: 100%;
        height: 48px;
        font-size: 16px;
        font-weight: 500;

        mat-icon {
          margin-right: 8px;
        }
      }
    }

    .tabs-card {
      padding: 0;

      ::ng-deep .mat-mdc-tab-group {
        height: 100%;
      }

      ::ng-deep .mat-mdc-tab-body-wrapper {
        flex: 1;
      }
    }

    .tab-content {
      padding: 24px;
      min-height: 400px;

      h3 {
        margin-top: 0;
        margin-bottom: 16px;
        color: var(--mat-app-primary);
      }

      p {
        line-height: 1.6;
        color: var(--mat-app-on-surface-variant);
      }

      .features-list {
        list-style: none;
        padding: 0;

        li {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 8px 0;

          mat-icon {
            color: #4CAF50;
            font-size: 20px;
            width: 20px;
            height: 20px;
          }
        }
      }

      .documents-list {
        .document-item {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 16px;
          border-radius: 8px;
          background: var(--mat-app-surface-variant);
          margin-bottom: 12px;

          mat-icon {
            color: var(--mat-app-primary);
          }

          .doc-info {
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: 4px;

            .doc-name {
              font-weight: 500;
            }

            .doc-date {
              font-size: 12px;
              color: var(--mat-app-on-surface-variant);
            }
          }
        }

        .empty-state {
          text-align: center;
          padding: 48px;
          color: var(--mat-app-on-surface-variant);
        }
      }

      .manager-info {
        display: flex;
        gap: 24px;
        margin-bottom: 24px;

        .manager-avatar {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: var(--mat-app-primary-container);
          display: flex;
          align-items: center;
          justify-content: center;

          mat-icon {
            font-size: 40px;
            width: 40px;
            height: 40px;
            color: var(--mat-app-primary);
          }
        }

        .manager-details {
          flex: 1;

          h4 {
            margin: 0 0 4px;
          }

          .manager-role {
            color: var(--mat-app-on-surface-variant);
            margin: 0 0 16px;
          }

          .contact-methods {
            display: flex;
            flex-direction: column;
            gap: 8px;

            button {
              justify-content: flex-start;

              mat-icon {
                margin-right: 8px;
              }
            }
          }
        }
      }

      .emergency-contacts {
        display: flex;
        flex-direction: column;
        gap: 16px;

        .contact-item {
          display: flex;
          gap: 16px;
          padding: 16px;
          border-radius: 8px;
          background: var(--mat-app-surface-variant);

          mat-icon {
            color: var(--mat-app-primary);
            margin-top: 4px;
          }

          strong {
            display: block;
            margin-bottom: 4px;
          }

          p {
            margin: 0;
          }
        }
      }
    }

    .action-buttons {
      display: flex;
      gap: 16px;
      justify-content: flex-end;
      flex-wrap: wrap;

      @media (max-width: 768px) {
        flex-direction: column;

        button {
          width: 100%;
        }
      }

      button mat-icon {
        margin-right: 8px;
      }
    }

    .loading-state {
      text-align: center;
      padding: 64px;

      mat-icon {
        font-size: 64px;
        width: 64px;
        height: 64px;
        color: var(--mat-app-primary);
        margin-bottom: 16px;
      }

      p {
        color: var(--mat-app-on-surface-variant);
      }
    }
  `],
})
export class TourDetailComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private dataService = inject(DataService);

  tour = signal<Tour | null>(null);
  
  relatedDocuments = computed(() => {
    const currentTour = this.tour();
    if (!currentTour) return [];
    
    return this.dataService.documents().filter(doc => 
      doc.relatedTourId === currentTour.id
    );
  });

  paymentProgress = computed(() => {
    const currentTour = this.tour();
    if (!currentTour) return 0;
    return Math.round((currentTour.paid / currentTour.price) * 100);
  });

  constructor() {
    const tourId = this.route.snapshot.paramMap.get('id');
    if (tourId) {
      const foundTour = this.dataService.tours().find(t => t.id === tourId);
      this.tour.set(foundTour || null);
    }
  }

  goBack(): void {
    this.router.navigate(['/tours']);
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }

  getMealType(meal: string): string {
    const mealTypes: Record<string, string> = {
      BB: 'Только завтрак',
      HB: 'Полупансион',
      FB: 'Полный пансион',
      AI: 'Всё включено',
    };
    return mealTypes[meal] || meal;
  }

  getStatusText(status: string): string {
    const statusTexts: Record<string, string> = {
      booked: 'Забронирован',
      awaiting_payment: 'Ожидает оплаты',
      paid: 'Оплачен',
      travelling: 'В путешествии',
      completed: 'Завершен',
      cancelled: 'Отменен',
    };
    return statusTexts[status] || status;
  }

  getStatusIcon(status: string): string {
    const statusIcons: Record<string, string> = {
      booked: 'bookmark',
      awaiting_payment: 'schedule',
      paid: 'check_circle',
      travelling: 'flight_takeoff',
      completed: 'done_all',
      cancelled: 'cancel',
    };
    return statusIcons[status] || 'info';
  }

  getStatusClass(status: string): string {
    return status.replace('_', '-');
  }

  getDocIcon(type: string): string {
    const docIcons: Record<string, string> = {
      contract: 'description',
      voucher: 'confirmation_number',
      insurance: 'health_and_safety',
      memo: 'article',
      ticket: 'airplane_ticket',
    };
    return docIcons[type] || 'insert_drive_file';
  }
}
