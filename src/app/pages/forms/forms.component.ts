import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-forms',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  template: `<div class="page-container"><h1>07 - Forms</h1><mat-card><mat-card-content><p>In costruzione...</p></mat-card-content></mat-card></div>`,
  styles: [`.page-container { max-width: 1000px; margin: 2rem auto; padding: 1rem; }`],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FormsComponent {}
