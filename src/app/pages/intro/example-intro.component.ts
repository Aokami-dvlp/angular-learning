import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { WelcomeService } from './welcome.service';

@Component({
  selector: 'app-intro-example',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule],
  template: `
    <mat-card>
      <mat-card-title>Mini esempio: Counter con Signals</mat-card-title>
      <mat-card-content>
        <p>Un contatore minimale che usa Signals per lo stato locale e un servizio DI.</p>

        <div class="counter">
          <button mat-raised-button color="primary" (click)="decrement()">-</button>
          <div class="count">{{ count() }}</div>
          <button mat-raised-button color="primary" (click)="increment()">+</button>
        </div>

        <p>Nome applicazione (dal servizio): <strong>{{ appName }}</strong></p>
      </mat-card-content>
      <mat-card-actions>
        <button mat-button (click)="reset()">Reset</button>
      </mat-card-actions>
    </mat-card>
  `,
  styles: [`
    .counter{display:flex;align-items:center;gap:1rem;margin:1rem 0}
    .count{min-width:3rem;text-align:center;font-weight:600}
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class IntroExampleComponent {
  count = signal(0);
  appName = '';

  constructor(private welcome: WelcomeService) {
    this.appName = this.welcome.getAppName();
  }

  increment() { this.count.update(c => c + 1); }
  decrement() { this.count.update(c => c - 1); }
  reset() { this.count.set(0); }
}
