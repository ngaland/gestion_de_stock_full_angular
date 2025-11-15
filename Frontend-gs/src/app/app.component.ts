import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NgIf } from '@angular/common';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgIf],
  template: `
    <div class="min-h-screen flex flex-col">
      <header class="bg-white border-b">
        <div class="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <a routerLink="/" class="text-xl font-semibold">GS Manager</a>
          <nav class="flex items-center gap-4">
            <a routerLink="/" routerLinkActive="text-gray-900" class="text-gray-600 hover:text-gray-900">Home</a>
            <a routerLink="/dashboard" routerLinkActive="text-gray-900" class="text-gray-600 hover:text-gray-900">Dashboard</a>
            <ng-container *ngIf="!isAuthenticated; else logged">
              <a routerLink="/login" class="text-gray-600 hover:text-gray-900">Log in</a>
              <a routerLink="/register" class="inline-flex items-center px-3 py-1.5 rounded-md bg-gray-900 text-white hover:bg-gray-800">Sign up</a>
            </ng-container>
            <ng-template #logged>
              <button (click)="onLogout()" class="inline-flex items-center px-3 py-1.5 rounded-md bg-red-600 text-white border border-red-600 hover:bg-red-700">Logout</button>
            </ng-template>
          </nav>
        </div>
      </header>

      <main class="flex-1">
        <router-outlet />
      </main>

      <footer class="bg-black">
        <div class="max-w-7xl mx-auto px-4 py-6 text-sm text-[beige]">© {{ year }} GS Manager</div>
      </footer>
    </div>
  `
})
export class AppComponent {
  title = 'frontend-gs';
  year = new Date().getFullYear();
  constructor(private auth: AuthService) {}
  get isAuthenticated(): boolean { return this.auth.isAuthenticated(); }
  onLogout(): void { this.auth.logout(); }
}
