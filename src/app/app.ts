import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatMenuModule } from '@angular/material/menu';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService } from './core/services/auth.service';
import { DataService } from './core/services/data.service';
import { ThemeService } from './core/services/theme.service';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatBadgeModule,
    MatTooltipModule,
    MatMenuModule,
    MatSlideToggleModule,
    MatDividerModule,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class AppComponent {
  authService = inject(AuthService);
  dataService = inject(DataService);
  themeService = inject(ThemeService);
  router = inject(Router);

  navItems = [
    { path: '/dashboard', icon: 'dashboard', label: 'Главная' },
    { path: '/tours', icon: 'luggage', label: 'Мои туры' },
    { path: '/documents', icon: 'description', label: 'Документы' },
    { path: '/messages', icon: 'chat', label: 'Сообщения', badge: this.dataService.unreadMessages },
    { path: '/profile', icon: 'person', label: 'Профиль' },
  ];

  logout(): void {
    this.authService.logout();
  }
}
