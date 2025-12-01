import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-binding-directives',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  template: `
    <div class="page-container">
      <h1>03 - Binding & Directives</h1>
      <mat-card>
        <mat-card-content>
          <p>In costruzione...</p>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .page-container { max-width: 980px; margin: 2rem auto; padding: 1rem; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BindingDirectivesComponent {}
