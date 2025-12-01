import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-example-data-binding',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatButtonModule, MatInputModule, MatFormFieldModule],
  template: `
    <div class="example-container">
      <h3>Property Binding Demo</h3>
      <mat-card>
        <mat-card-content>
          <div class="input-group">
            <mat-form-field class="full-width">
              <mat-label>Testo per property binding</mat-label>
              <input matInput [(ngModel)]="inputText" placeholder="Inserisci testo">
            </mat-form-field>
          </div>
          <div class="result" [style.color]="'#1976d2'" [title]="inputText">
            <strong>Risultato:</strong> {{ inputText || '(testo vuoto)' }}
          </div>
        </mat-card-content>
      </mat-card>

      <h3>Event Binding Demo</h3>
      <mat-card>
        <mat-card-content>
          <div class="button-group">
            <button mat-raised-button color="primary" (click)="onButtonClick()">
              Clicca Mi
            </button>
            <button mat-raised-button (click)="resetCounter()">
              Ripristina
            </button>
          </div>
          <div class="result">
            <strong>Contatore clic:</strong> {{ clickCount() }}
          </div>
        </mat-card-content>
      </mat-card>

      <h3>Two-Way Binding Demo</h3>
      <mat-card>
        <mat-card-content>
          <div class="input-group">
            <mat-form-field class="full-width">
              <mat-label>Nome</mat-label>
              <input matInput [(ngModel)]="name" placeholder="Inserisci il tuo nome">
            </mat-form-field>
          </div>
          <div class="result">
            <strong>Two-way binding:</strong> Ciao {{ name || 'Straniero' }}!
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .example-container {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }
    h3 {
      margin-top: 1rem;
      margin-bottom: 0.5rem;
      color: #1976d2;
    }
    .input-group {
      margin-bottom: 1rem;
    }
    .full-width {
      width: 100%;
    }
    .result {
      margin-top: 1rem;
      padding: 1rem;
      background: #f5f5f5;
      border-left: 4px solid #1976d2;
      border-radius: 4px;
    }
    .button-group {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 1rem;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DataBindingExampleComponent {
  inputText = '';
  name = '';
  clickCount = signal(0);

  onButtonClick(): void {
    this.clickCount.update(count => count + 1);
  }

  resetCounter(): void {
    this.clickCount.set(0);
  }
}
