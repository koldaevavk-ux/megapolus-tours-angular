import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { DataService } from '../../core/services/data.service';

@Component({
  selector: 'app-profile',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatSnackBarModule,
  ],
  template: `
    <div class="profile-container">
      <h1>
        <mat-icon>person</mat-icon>
        Мой профиль
      </h1>

      <div class="profile-grid">
        <!-- Profile Info Card -->
        <mat-card class="profile-info-card">
          <mat-card-header>
            <mat-card-title>Личная информация</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <div class="avatar-section">
              <img
                [src]="dataService.currentUser().avatar"
                [alt]="fullName()"
                class="avatar"
              />
              <div class="avatar-info">
                <h2>{{ fullName() }}</h2>
                <p>{{ dataService.currentUser().email }}</p>
              </div>
            </div>

            <mat-divider />

            @if (!editMode()) {
              <div class="info-list">
                <div class="info-row">
                  <mat-icon>email</mat-icon>
                  <div class="info-content">
                    <span class="label">Email</span>
                    <span class="value">{{ dataService.currentUser().email }}</span>
                  </div>
                </div>
                <mat-divider />

                <div class="info-row">
                  <mat-icon>phone</mat-icon>
                  <div class="info-content">
                    <span class="label">Телефон</span>
                    <span class="value">{{ dataService.currentUser().phone }}</span>
                  </div>
                </div>
                <mat-divider />

                <div class="info-row">
                  <mat-icon>cake</mat-icon>
                  <div class="info-content">
                    <span class="label">Дата рождения</span>
                    <span class="value">{{ formatDate(dataService.currentUser().birthDate) }}</span>
                  </div>
                </div>
                <mat-divider />

                <div class="info-row">
                  <mat-icon>badge</mat-icon>
                  <div class="info-content">
                    <span class="label">Паспорт</span>
                    <span class="value">{{ dataService.currentUser().passport }}</span>
                  </div>
                </div>
                <mat-divider />

                <div class="info-row">
                  <mat-icon>calendar_today</mat-icon>
                  <div class="info-content">
                    <span class="label">Дата выдачи паспорта</span>
                    <span class="value">{{ formatDate(dataService.currentUser().passportIssueDate) }}</span>
                  </div>
                </div>
              </div>

              <div class="actions">
                <button mat-raised-button color="primary" (click)="enableEditMode()">
                  <mat-icon>edit</mat-icon>
                  Редактировать профиль
                </button>
              </div>
            } @else {
              <form [formGroup]="profileForm" (ngSubmit)="saveProfile()" class="edit-form">
                <mat-form-field appearance="outline">
                  <mat-label>Имя</mat-label>
                  <input matInput formControlName="firstName" />
                  <mat-icon matPrefix>person</mat-icon>
                  @if (profileForm.get('firstName')?.hasError('required')) {
                    <mat-error>Обязательное поле</mat-error>
                  }
                </mat-form-field>

                <mat-form-field appearance="outline">
                  <mat-label>Фамилия</mat-label>
                  <input matInput formControlName="lastName" />
                  <mat-icon matPrefix>person</mat-icon>
                  @if (profileForm.get('lastName')?.hasError('required')) {
                    <mat-error>Обязательное поле</mat-error>
                  }
                </mat-form-field>

                <mat-form-field appearance="outline">
                  <mat-label>Email</mat-label>
                  <input matInput type="email" formControlName="email" />
                  <mat-icon matPrefix>email</mat-icon>
                  @if (profileForm.get('email')?.hasError('required')) {
                    <mat-error>Обязательное поле</mat-error>
                  }
                  @if (profileForm.get('email')?.hasError('email')) {
                    <mat-error>Некорректный email</mat-error>
                  }
                </mat-form-field>

                <mat-form-field appearance="outline">
                  <mat-label>Телефон</mat-label>
                  <input matInput type="tel" formControlName="phone" />
                  <mat-icon matPrefix>phone</mat-icon>
                  @if (profileForm.get('phone')?.hasError('required')) {
                    <mat-error>Обязательное поле</mat-error>
                  }
                </mat-form-field>

                <mat-form-field appearance="outline">
                  <mat-label>Дата рождения</mat-label>
                  <input matInput type="date" formControlName="birthDate" />
                  <mat-icon matPrefix>cake</mat-icon>
                </mat-form-field>

                <mat-form-field appearance="outline">
                  <mat-label>Паспорт</mat-label>
                  <input matInput formControlName="passport" />
                  <mat-icon matPrefix>badge</mat-icon>
                </mat-form-field>

                <mat-form-field appearance="outline">
                  <mat-label>Дата выдачи паспорта</mat-label>
                  <input matInput type="date" formControlName="passportIssueDate" />
                  <mat-icon matPrefix>calendar_today</mat-icon>
                </mat-form-field>

                <div class="form-actions">
                  <button mat-button type="button" (click)="cancelEdit()">
                    Отмена
                  </button>
                  <button
                    mat-raised-button
                    color="primary"
                    type="submit"
                    [disabled]="profileForm.invalid || saving()"
                  >
                    <mat-icon>save</mat-icon>
                    {{ saving() ? 'Сохранение...' : 'Сохранить' }}
                  </button>
                </div>
              </form>
            }
          </mat-card-content>
        </mat-card>

        <!-- Stats and Additional Info -->
        <div class="side-section">
          <!-- Travel Stats Card -->
          <mat-card class="stats-card">
            <mat-card-header>
              <mat-card-title>Статистика путешествий</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="stat-item">
                <mat-icon>flight_takeoff</mat-icon>
                <div>
                  <span class="stat-value">{{ dataService.tours().length }}</span>
                  <span class="stat-label">Туров забронировано</span>
                </div>
              </div>
              <mat-divider />

              <div class="stat-item">
                <mat-icon>check_circle</mat-icon>
                <div>
                  <span class="stat-value">{{ completedTours() }}</span>
                  <span class="stat-label">Туров завершено</span>
                </div>
              </div>
              <mat-divider />

              <div class="stat-item">
                <mat-icon>public</mat-icon>
                <div>
                  <span class="stat-value">3</span>
                  <span class="stat-label">Стран посещено</span>
                </div>
              </div>
              <mat-divider />

              <div class="stat-item">
                <mat-icon>nights_stay</mat-icon>
                <div>
                  <span class="stat-value">{{ totalNights() }}</span>
                  <span class="stat-label">Ночей в путешествиях</span>
                </div>
              </div>
            </mat-card-content>
          </mat-card>

          <!-- Password Change Card -->
          <mat-card class="password-card">
            <mat-card-header>
              <mat-card-title>Безопасность</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              @if (!changePasswordMode()) {
                <p class="security-info">
                  Рекомендуется периодически менять пароль для обеспечения безопасности вашего аккаунта.
                </p>
                <button
                  mat-raised-button
                  color="accent"
                  (click)="enablePasswordChange()"
                >
                  <mat-icon>lock</mat-icon>
                  Изменить пароль
                </button>
              } @else {
                <form
                  [formGroup]="passwordForm"
                  (ngSubmit)="changePassword()"
                  class="password-form"
                >
                  <mat-form-field appearance="outline">
                    <mat-label>Текущий пароль</mat-label>
                    <input
                      matInput
                      [type]="hideCurrentPassword() ? 'password' : 'text'"
                      formControlName="currentPassword"
                    />
                    <button
                      mat-icon-button
                      matSuffix
                      type="button"
                      (click)="hideCurrentPassword.set(!hideCurrentPassword())"
                    >
                      <mat-icon>{{
                        hideCurrentPassword() ? 'visibility_off' : 'visibility'
                      }}</mat-icon>
                    </button>
                    @if (passwordForm.get('currentPassword')?.hasError('required')) {
                      <mat-error>Обязательное поле</mat-error>
                    }
                  </mat-form-field>

                  <mat-form-field appearance="outline">
                    <mat-label>Новый пароль</mat-label>
                    <input
                      matInput
                      [type]="hideNewPassword() ? 'password' : 'text'"
                      formControlName="newPassword"
                    />
                    <button
                      mat-icon-button
                      matSuffix
                      type="button"
                      (click)="hideNewPassword.set(!hideNewPassword())"
                    >
                      <mat-icon>{{
                        hideNewPassword() ? 'visibility_off' : 'visibility'
                      }}</mat-icon>
                    </button>
                    @if (passwordForm.get('newPassword')?.hasError('required')) {
                      <mat-error>Обязательное поле</mat-error>
                    }
                    @if (passwordForm.get('newPassword')?.hasError('minlength')) {
                      <mat-error>Минимум 6 символов</mat-error>
                    }
                  </mat-form-field>

                  <mat-form-field appearance="outline">
                    <mat-label>Подтвердите новый пароль</mat-label>
                    <input
                      matInput
                      [type]="hideConfirmPassword() ? 'password' : 'text'"
                      formControlName="confirmPassword"
                    />
                    <button
                      mat-icon-button
                      matSuffix
                      type="button"
                      (click)="hideConfirmPassword.set(!hideConfirmPassword())"
                    >
                      <mat-icon>{{
                        hideConfirmPassword() ? 'visibility_off' : 'visibility'
                      }}</mat-icon>
                    </button>
                    @if (passwordForm.get('confirmPassword')?.hasError('required')) {
                      <mat-error>Обязательное поле</mat-error>
                    }
                    @if (passwordForm.hasError('passwordMismatch')) {
                      <mat-error>Пароли не совпадают</mat-error>
                    }
                  </mat-form-field>

                  <div class="form-actions">
                    <button mat-button type="button" (click)="cancelPasswordChange()">
                      Отмена
                    </button>
                    <button
                      mat-raised-button
                      color="primary"
                      type="submit"
                      [disabled]="passwordForm.invalid || saving()"
                    >
                      <mat-icon>check</mat-icon>
                      {{ saving() ? 'Сохранение...' : 'Изменить пароль' }}
                    </button>
                  </div>
                </form>
              }
            </mat-card-content>
          </mat-card>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .profile-container {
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

      .profile-grid {
        display: grid;
        grid-template-columns: 1fr 400px;
        gap: 24px;

        @media (max-width: 1024px) {
          grid-template-columns: 1fr;
        }
      }

      .profile-info-card {
        height: fit-content;
      }

      .avatar-section {
        display: flex;
        align-items: center;
        gap: 24px;
        padding: 24px 0;

        .avatar {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          object-fit: cover;
          border: 4px solid var(--mat-app-primary);
        }

        .avatar-info {
          flex: 1;

          h2 {
            margin: 0 0 8px;
            font-size: 1.5rem;
            font-weight: 500;
          }

          p {
            margin: 0;
            color: var(--mat-app-on-surface-variant);
          }
        }
      }

      .info-list {
        padding: 24px 0;

        .info-row {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          padding: 16px 0;

          mat-icon {
            color: var(--mat-app-primary);
            margin-top: 4px;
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
              font-weight: 400;
            }
          }
        }
      }

      .actions {
        padding: 24px 0 0;
        display: flex;
        justify-content: flex-end;

        button mat-icon {
          margin-right: 8px;
        }
      }

      .edit-form {
        padding: 24px 0;
        display: flex;
        flex-direction: column;
        gap: 16px;

        mat-form-field {
          width: 100%;
        }
      }

      .form-actions {
        display: flex;
        justify-content: flex-end;
        gap: 12px;
        padding-top: 16px;

        button mat-icon {
          margin-right: 8px;
        }
      }

      .side-section {
        display: flex;
        flex-direction: column;
        gap: 24px;
      }

      .stats-card {
        .stat-item {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 16px 0;

          mat-icon {
            font-size: 32px;
            width: 32px;
            height: 32px;
            color: var(--mat-app-primary);
          }

          div {
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: 4px;
          }

          .stat-value {
            font-size: 24px;
            font-weight: 600;
            color: var(--mat-app-primary);
          }

          .stat-label {
            font-size: 14px;
            color: var(--mat-app-on-surface-variant);
          }
        }
      }

      .password-card {
        .security-info {
          line-height: 1.6;
          margin-bottom: 24px;
          color: var(--mat-app-on-surface-variant);
        }

        button mat-icon {
          margin-right: 8px;
        }

        .password-form {
          display: flex;
          flex-direction: column;
          gap: 16px;

          mat-form-field {
            width: 100%;
          }
        }
      }
    `,
  ],
})
export class ProfileComponent {
  private fb = inject(FormBuilder);
  private snackBar = inject(MatSnackBar);
  dataService = inject(DataService);

  editMode = signal(false);
  saving = signal(false);
  changePasswordMode = signal(false);
  hideCurrentPassword = signal(true);
  hideNewPassword = signal(true);
  hideConfirmPassword = signal(true);

  profileForm: FormGroup;
  passwordForm: FormGroup;

  fullName = () => {
    const user = this.dataService.currentUser();
    return `${user.firstName} ${user.lastName}`;
  };

  completedTours = () => {
    return this.dataService.tours().filter((t) => t.status === 'completed')
      .length;
  };

  totalNights = () => {
    return this.dataService
      .tours()
      .filter((t) => t.status === 'completed')
      .reduce((sum, tour) => sum + tour.nights, 0);
  };

  constructor() {
    const user = this.dataService.currentUser();

    this.profileForm = this.fb.group({
      firstName: [user.firstName, Validators.required],
      lastName: [user.lastName, Validators.required],
      email: [user.email, [Validators.required, Validators.email]],
      phone: [user.phone, Validators.required],
      birthDate: [user.birthDate],
      passport: [user.passport],
      passportIssueDate: [user.passportIssueDate],
    });

    this.passwordForm = this.fb.group(
      {
        currentPassword: ['', Validators.required],
        newPassword: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', Validators.required],
      },
      { validators: this.passwordMatchValidator }
    );
  }

  enableEditMode(): void {
    this.editMode.set(true);
  }

  cancelEdit(): void {
    const user = this.dataService.currentUser();
    this.profileForm.patchValue({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
      birthDate: user.birthDate,
      passport: user.passport,
      passportIssueDate: user.passportIssueDate,
    });
    this.editMode.set(false);
  }

  saveProfile(): void {
    if (this.profileForm.valid) {
      this.saving.set(true);

      setTimeout(() => {
        this.dataService.updateUserProfile(this.profileForm.value);
        this.saving.set(false);
        this.editMode.set(false);
        this.snackBar.open('Профиль успешно обновлен', 'Закрыть', {
          duration: 3000,
          horizontalPosition: 'end',
          verticalPosition: 'top',
        });
      }, 1000);
    }
  }

  enablePasswordChange(): void {
    this.changePasswordMode.set(true);
  }

  cancelPasswordChange(): void {
    this.passwordForm.reset();
    this.changePasswordMode.set(false);
  }

  changePassword(): void {
    if (this.passwordForm.valid) {
      this.saving.set(true);

      setTimeout(() => {
        this.saving.set(false);
        this.changePasswordMode.set(false);
        this.passwordForm.reset();
        this.snackBar.open('Пароль успешно изменен', 'Закрыть', {
          duration: 3000,
          horizontalPosition: 'end',
          verticalPosition: 'top',
        });
      }, 1000);
    }
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }

  private passwordMatchValidator(group: FormGroup): { [key: string]: boolean } | null {
    const newPassword = group.get('newPassword');
    const confirmPassword = group.get('confirmPassword');

    if (!newPassword || !confirmPassword) {
      return null;
    }

    return newPassword.value === confirmPassword.value
      ? null
      : { passwordMismatch: true };
  }
}
