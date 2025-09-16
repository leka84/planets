import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MainLayoutComponent } from './layout/main-layout.component';

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MainLayoutComponent],
  template: '<app-main-layout></app-main-layout>'
})
export class AppComponent {}
