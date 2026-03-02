import { Injectable, signal, effect } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private isDarkModeSignal = signal<boolean>(false);

  isDarkMode = this.isDarkModeSignal.asReadonly();

  constructor() {
    // Check localStorage for saved theme preference
    const savedTheme = localStorage.getItem('mt_theme');
    if (savedTheme === 'dark') {
      this.isDarkModeSignal.set(true);
    } else if (savedTheme === 'light') {
      this.isDarkModeSignal.set(false);
    } else {
      // Check system preference
      const prefersDark = window.matchMedia(
        '(prefers-color-scheme: dark)'
      ).matches;
      this.isDarkModeSignal.set(prefersDark);
    }

    // Apply theme on init and when it changes
    effect(() => {
      this.applyTheme();
    });
  }

  toggleTheme(): void {
    this.isDarkModeSignal.update((current) => !current);
    localStorage.setItem('mt_theme', this.isDarkMode() ? 'dark' : 'light');
  }

  private applyTheme(): void {
    const htmlElement = document.documentElement;
    if (this.isDarkMode()) {
      htmlElement.classList.add('dark-theme');
    } else {
      htmlElement.classList.remove('dark-theme');
    }
  }
}
