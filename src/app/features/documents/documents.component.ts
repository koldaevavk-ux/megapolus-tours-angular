import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { DataService } from '../../core/services/data.service';
import { DocumentType } from '../../core/models';

@Component({
  selector: 'app-documents',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatFormFieldModule,
    MatSelectModule,
  ],
  template: `
    <div class="documents-container">
      <h1>
        <mat-icon>folder</mat-icon>
        Мои документы
      </h1>

      <!-- Filter -->
      <div class="filter-section">
        <mat-form-field appearance="outline">
          <mat-label>Тип документа</mat-label>
          <mat-select [(value)]="selectedType">
            <mat-option value="all">Все типы</mat-option>
            <mat-option value="contract">Договор</mat-option>
            <mat-option value="voucher">Ваучер</mat-option>
            <mat-option value="insurance">Страховка</mat-option>
            <mat-option value="memo">Памятка</mat-option>
            <mat-option value="ticket">Билет</mat-option>
          </mat-select>
        </mat-form-field>
      </div>

      <!-- Documents List -->
      <div class="documents-grid">
        @for (doc of filteredDocuments(); track doc.id) {
          <mat-card class="document-card">
            <mat-card-header>
              <mat-icon mat-card-avatar>{{
                dataService.documentTypeConfig[doc.type].icon
              }}</mat-icon>
              <mat-card-title>{{ doc.name }}</mat-card-title>
              <mat-card-subtitle>
                {{ formatDate(doc.date) }} • {{ doc.size }}
              </mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <mat-chip [class]="'chip-' + doc.type">
                {{ dataService.documentTypeConfig[doc.type].label }}
              </mat-chip>
            </mat-card-content>
            <mat-card-actions>
              <button mat-button color="primary">
                <mat-icon>visibility</mat-icon>
                Просмотр
              </button>
              <button mat-button color="primary">
                <mat-icon>download</mat-icon>
                Скачать
              </button>
            </mat-card-actions>
          </mat-card>
        } @empty {
          <div class="empty-state">
            <mat-icon>folder_open</mat-icon>
            <p>Документы не найдены</p>
          </div>
        }
      </div>
    </div>
  `,
  styles: [
    `
      .documents-container {
        padding: 24px;
        max-width: 1400px;
        margin: 0 auto;
      }

      h1 {
        display: flex;
        align-items: center;
        gap: 12px;
        margin: 0 0 32px 0;
        font-size: 2rem;
        font-weight: 500;

        mat-icon {
          color: var(--mat-app-primary);
        }
      }

      .filter-section {
        margin-bottom: 24px;
      }

      .documents-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
        gap: 24px;
      }

      .document-card {
        mat-icon[mat-card-avatar] {
          background: var(--mat-app-primary-container);
          color: var(--mat-app-primary);
        }

        mat-chip {
          &.chip-contract {
            background: #e3f2fd;
            color: #1976d2;
          }
          &.chip-voucher {
            background: #e8f5e9;
            color: #388e3c;
          }
          &.chip-insurance {
            background: #fff3e0;
            color: #f57c00;
          }
          &.chip-memo {
            background: #fce4ec;
            color: #c2185b;
          }
          &.chip-ticket {
            background: #f3e5f5;
            color: #7b1fa2;
          }
        }
      }

      .empty-state {
        grid-column: 1 / -1;
        text-align: center;
        padding: 64px;

        mat-icon {
          font-size: 64px;
          width: 64px;
          height: 64px;
          color: var(--mat-app-on-surface-variant);
        }

        p {
          color: var(--mat-app-on-surface-variant);
          margin-top: 16px;
        }
      }
    `,
  ],
})
export class DocumentsComponent {
  dataService = inject(DataService);
  selectedType = signal<string | DocumentType>('all');

  filteredDocuments = computed(() => {
    const type = this.selectedType();
    if (type === 'all') {
      return this.dataService.documents();
    }
    return this.dataService
      .documents()
      .filter((doc) => doc.type === type);
  });

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }
}
