import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    RouterOutlet,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule
  ],
  template: `
    <div class="app-container">
      <!-- <header class="app-header">
        <mat-toolbar color="primary">
          <button mat-icon-button routerLink="/" aria-label="Home">
            <mat-icon>home</mat-icon>
          </button>
          <span class="app-title">Planet Explorer</span>
          <span class="spacer"></span>
          <button mat-icon-button aria-label="Settings">
            <mat-icon>settings</mat-icon>
          </button>
        </mat-toolbar>
      </header> -->

      <main class="app-content">
        <router-outlet></router-outlet>
      </main>

      <footer class="app-footer">
        <p>&copy; 2025 Planet Explorer. Built with Angular 18 & Material Design.</p>
      </footer>
    </div>
  `,
  styles: [`
    .app-container {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      max-width: 1440px;
      margin: 0 auto;
      width: 100%;
    }

    .app-header {
      position: sticky;
      top: 0;
      z-index: 1000;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      width: 100%;
    }

    .app-title {
      font-size: 1.2rem;
      font-weight: 500;
      margin-left: 16px;
    }

    .spacer {
      flex: 1 1 auto;
    }

    .app-content {
      flex: 1;
      background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
      width: 100%;
    }

    .app-footer {
      background: rgba(255, 255, 255, 0.9);
      padding: 16px;
      text-align: center;
      border-top: 1px solid rgba(0, 0, 0, 0.1);
      width: 100%;

      p {
        margin: 0;
        color: #666;
        font-size: 0.875rem;
      }
    }

    @media (max-width: 1400px) {
      .app-container {
        margin: 0 20px;
      }
    }

    @media (max-width: 768px) {
      .app-container {
        margin: 0 16px;
      }

      .app-title {
        font-size: 1rem;
        margin-left: 8px;
      }

      .app-footer {
        padding: 12px;

        p {
          font-size: 0.75rem;
        }
      }
    }
  `]
})
export class MainLayoutComponent {}
