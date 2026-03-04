import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatTabsModule } from '@angular/material/tabs';
import { DataService } from '../../../core/services/data.service';

@Component({
  selector: 'app-tours-list',
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatTabsModule,
  ],
  template: `
    <div class="tours-container">
      <h1>
        <mat-icon>luggage</mat-icon>
        Мои туры
      </h1>

      <mat-tab-group mat-stretch-tabs="false" class="tours-tabs">
        <mat-tab label="Все туры">
          <div class="tours-list">
            @for (tour of dataService.tours(); track tour.id) {
              <mat-card class="tour-card-full filled-card" [routerLink]="['/tours', tour.id]">
                <div class="tour-card-content">
                  <img [src]="tour.imageUrl" [alt]="tour.destination" class="tour-image" />
                  <div class="tour-details">
                    <div class="tour-header">
                      <div>
                        <h2>{{ tour.destination }}</h2>
                        <p class="hotel">{{ tour.hotel }}</p>
                        <p class="booking-number">№ {{ tour.bookingNumber }}</p>
                      </div>
                      <mat-chip [color]="dataService.statusConfig[tour.status].color">
                        <mat-icon>{{ dataService.statusConfig[tour.status].icon }}</mat-icon>
                        {{ dataService.statusConfig[tour.status].label }}
                      </mat-chip>
                    </div>

                    <div class="tour-info-grid">
                      <div class="info-item">
                        <mat-icon>calendar_today</mat-icon>
                        <div>
                          <span class="label">Даты</span>
                          <span class="value">{{ tour.startDate | date: 'dd.MM.yyyy' }} - {{ tour.endDate | date: 'dd.MM.yyyy' }}</span>
                        </div>
                      </div>

                      <div class="info-item">
                        <mat-icon>nights_stay</mat-icon>
                        <div>
                          <span class="label">Ночей</span>
                          <span class="value">{{ tour.nights }}</span>
                        </div>
                      </div>

                      <div class="info-item">
                        <mat-icon>people</mat-icon>
                        <div>
                          <span class="label">Туристов</span>
                          <span class="value">{{ tour.travelers }} чел.</span>
                        </div>
                      </div>

                      <div class="info-item">
                        <mat-icon>restaurant</mat-icon>
                        <div>
                          <span class="label">Питание</span>
                          <span class="value">{{ getMealType(tour.meal) }}</span>
                        </div>
                      </div>
                    </div>

                    <div class="tour-footer">
                      <div class="price-info">
                        <span class="price">{{ tour.price | number }} ₽</span>
                        @if (tour.paid < tour.price) {
                          <span class="paid-info">Оплачено: {{ tour.paid | number }} ₽</span>
                        } @else {
                          <span class="paid-full">Оплачено полностью</span>
                        }
                      </div>
                      <div class="actions">
                        <button mat-raised-button color="primary">
                          <mat-icon>info</mat-icon>
                          Подробнее
                        </button>
                        @if (tour.paid < tour.price) {
                          <button mat-raised-button color="accent">
                            <mat-icon>credit_card</mat-icon>
                            Оплатить
                          </button>
                        }
                      </div>
                    </div>
                  </div>
                </div>
              </mat-card>
            }
          </div>
        </mat-tab>

        <mat-tab label="Активные">
          <div class="tours-list">
            @for (tour of dataService.activeTours(); track tour.id) {
              <mat-card class="tour-card-full filled-card" [routerLink]="['/tours', tour.id]">
                <div class="tour-card-content">
                  <img [src]="tour.imageUrl" [alt]="tour.destination" />
                  <div class="tour-details">
                    <h2>{{ tour.destination }}</h2>
                    <p>{{ tour.hotel }}</p>
                  </div>
                </div>
              </mat-card>
            }
          </div>
        </mat-tab>
      </mat-tab-group>
    </div>
  `,
  styles: [`
    .tours-container {
      max-width: 1200px;
      margin: 0 auto;
    }

    h1 {
      display: flex;
      align-items: center;
      gap: 12px;
      margin: 0 0 32px 0;
      font-size: 32px;
      font-weight: 600;

      mat-icon {
        color: var(--brand-primary);
      }
    }

    .tours-tabs {
      margin-bottom: 24px;
    }

    .tours-list {
      display: flex;
      flex-direction: column;
      gap: 24px;
      padding: 24px 0;
    }

    .tour-card-full {
      cursor: pointer;
      transition: transform 0.2s ease;

      &:hover {
        transform: translateY(-2px);
      }

      .tour-card-content {
        display: flex;
        gap: 24px;

        @media (max-width: 768px) {
          flex-direction: column;
        }
      }

      .tour-image {
        width: 280px;
        height: 200px;
        object-fit: cover;
        border-radius: 8px;
        flex-shrink: 0;

        @media (max-width: 768px) {
          width: 100%;
        }
      }

      .tour-details {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      .tour-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 16px;

        h2 {
          margin: 0 0 4px 0;
          font-size: 24px;
          font-weight: 600;
        }

        .hotel {
          margin: 0 0 4px 0;
          font-size: 16px;
          color: var(--mat-sys-on-surface-variant);
        }

        .booking-number {
          margin: 0;
          font-size: 12px;
          color: var(--mat-sys-on-surface-variant);
        }

        mat-chip {
          mat-icon {
            font-size: 16px;
            width: 16px;
            height: 16px;
            margin-right: 4px;
          }
        }
      }

      .tour-info-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 16px;
      }

      .info-item {
        display: flex;
        align-items: flex-start;
        gap: 8px;

        mat-icon {
          color: var(--brand-primary);
          font-size: 20px;
          width: 20px;
          height: 20px;
        }

        div {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .label {
          font-size: 12px;
          color: var(--mat-sys-on-surface-variant);
        }

        .value {
          font-size: 14px;
          font-weight: 500;
        }
      }

      .tour-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-top: 16px;
        border-top: 1px solid var(--mat-sys-outline-variant);

        @media (max-width: 768px) {
          flex-direction: column;
          align-items: flex-start;
          gap: 16px;
        }
      }

      .price-info {
        display: flex;
        flex-direction: column;
        gap: 4px;

        .price {
          font-size: 24px;
          font-weight: 600;
          color: var(--brand-primary);
        }

        .paid-info {
          font-size: 14px;
          color: var(--mat-sys-on-surface-variant);
        }

        .paid-full {
          font-size: 14px;
          color: #4CAF50;
          display: flex;
          align-items: center;
          gap: 4px;

          &::before {
            content: '✓';
            font-weight: bold;
          }
        }
      }

      .actions {
        display: flex;
        gap: 12px;

        button {
          mat-icon {
            font-size: 18px;
            width: 18px;
            height: 18px;
            margin-right: 4px;
          }
        }
      }
    }
  `],
})
export class ToursListComponent {
  dataService = inject(DataService);

  getMealType(meal: string): string {
    const mealTypes: Record<string, string> = {
      BB: 'Только завтрак',
      HB: 'Полупансион',
      FB: 'Полный пансион',
      AI: 'Всё включено',
    };
    return mealTypes[meal] || meal;
  }
}
