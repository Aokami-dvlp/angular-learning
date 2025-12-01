# 🚀 Guida: Angular Zoneless - Modalità di Apprendimento

## Cos'è questo progetto?
Un progetto Angular **21** configurato in modalità **zoneless** con esercizi pratici per imparare come funziona il change detection senza Zone.js.

## 📋 Configurazione Zoneless

### File principale: `src/app/app.config.ts`
```typescript
import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),  // ← Abilita change detection zoneless
    // ...altri provider
  ]
};
```

**Cosa fa:**
- Disabilita `zone.js` 
- Usa il nuovo sistema di change detection basato su **Signals**
- Riduce il lavoro automatico, obbligandoti a gestire l'UI consapevolmente

---

## 🎯 Concetti Chiave da Imparare

### 1. **Signals** - Stato Reattivo
```typescript
import { signal } from '@angular/core';

// Crea uno stato reattivo
counter = signal(0);

// Leggi il valore con ()
console.log(this.counter());

// Aggiorna il valore
this.counter.set(5);
this.counter.update(c => c + 1);
```

**Perché in zoneless?** Signals comunicano al framework quando cambia lo stato, senza bisogno di zone.js per intercettare callback asincrone.

### 2. **ChangeDetectionStrategy.OnPush**
```typescript
import { ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,  // ← Esplicito
  // ...
})
export class App { }
```

**Cosa significa:**
- Il componente si aggiorna SOLO quando:
  - Un Input cambia
  - Un Signal usato in template cambia
  - Un evento è generato nel template
  - Chiami manualmente `markForCheck()`
- NON esegue automaticamente il change detection su qualunque evento asincrono

### 3. **Event Binding** in Zoneless
```html
<!-- Tutto funziona normalmente, ma il framework sa esattamente quando aggiornarsi -->
<button (click)="increment()">+1</button>

<!-- Input binding -->
<input [value]="text()" (input)="updateText($event.target.value)" />
```

### 4. **Loop Moderno con @for**
```html
<!-- Sintassi Angular 17+ -->
@for (item of items(); track $index) {
  <li>{{ item }}</li>
}
```

---

## 🏃 Come Avviare il Progetto

### Start dev server:
```bash
cd C:\Users\crown\Desktop\Angular\angular-learning
npm start
```
Apri http://localhost:4200 (o porta diversa se occupata)

### Build per produzione:
```bash
npm run build
```

### Eseguire test:
```bash
npm test
```

---

## 📚 Esercizi di Apprendimento

### Esercizio 1: Modifica il Counter
**File:** `src/app/app.ts`

Prova a:
1. Aggiungere un bottone "Reset" che riporta a 0
2. Limitare il counter tra -10 e +10
3. Aggiungere un input per impostare il valore manualmente

```typescript
// Hint: usa signal.set() o signal.update()
reset() {
  this.counter.set(0);
}
```

### Esercizio 2: Crea un Nuovo Componente
Crea un file `src/app/counter.component.ts`:

```typescript
import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-counter',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>
      <p>Contatore: {{ count() }}</p>
      <button (click)="add()">Incrementa</button>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CounterComponent {
  count = signal(0);
  add() { this.count.update(c => c + 1); }
}
```

Importalo in `app.ts` e usalo nel template:
```html
<app-counter></app-counter>
```

### Esercizio 3: Fetch Asincrono
Aggiungi un servizio che simula una API call:

```typescript
// src/app/data.service.ts
import { Injectable } from '@angular/core';
import { signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class DataService {
  data = signal<string | null>(null);
  loading = signal(false);

  fetchData() {
    this.loading.set(true);
    setTimeout(() => {
      this.data.set('Dati ricevuti!');
      this.loading.set(false);
    }, 2000);
  }
}
```

Usalo in un componente:
```typescript
constructor(private dataService: DataService) {}

loadData() {
  this.dataService.fetchData();
}
```

---

## 🔍 Differenze Zone.js vs Zoneless

| Aspetto | Zone.js | Zoneless |
|---------|---------|----------|
| Intercetta | ✅ Callback asincroni | ❌ No |
| Change Detection | 🔄 Automatico | 📍 Manuale/Signals |
| Performance | ⚠️ Overhead | ✅ Ottimizzato |
| Complessità | ⬇️ Bassa | ⬆️ Media |
| Learning Curve | ⬇️ Più facile | ⬆️ Più esplicito |

---

## 🛠️ Debug in Modalità Zoneless

Se qualcosa non si aggiorna:

1. **Verifica che usi un Signal:**
   ```typescript
   myState = signal(initialValue);  // ✅
   myState = initialValue;           // ❌ Questo non funziona
   ```

2. **Assicurati di chiamare il Signal nel template:**
   ```html
   {{ myState() }}  <!-- ✅ Funziona -->
   {{ myState }}    <!-- ❌ Non funziona -->
   ```

3. **Usa `ChangeDetectorRef` se necessario:**
   ```typescript
   import { ChangeDetectorRef } from '@angular/core';
   
   constructor(private cdr: ChangeDetectorRef) {}
   
   someMethod() {
     this.cdr.markForCheck();
   }
   ```

---

## 📖 Risorse

- [Angular Docs - Change Detection](https://angular.dev/guide/change-detection)
- [Angular Docs - Signals](https://angular.dev/guide/signals)
- [Angular Docs - Performance Guide](https://angular.dev/guide/performance)

---

## 🎓 Prossimi Passi

1. ✅ Comprendi Signals e OnPush (sei qui!)
2. 📍 Crea componenti con Inputs/Outputs
3. 📍 Implementa un servizio con Observable + Signals
4. 📍 Configura routing avanzato
5. 📍 Aggiungi Forms (Reactive/Template-driven)
6. 📍 Impara RxJS con Zoneless

---

Buon apprendimento! 🚀
