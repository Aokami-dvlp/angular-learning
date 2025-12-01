import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class WelcomeService {
  getAppName(): string {
    return 'Angular Learning - Enciclopedia';
  }
}
