import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';
import { IntroExampleComponent } from './example-intro.component';

@Component({
  selector: 'app-intro',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatDividerModule, MatListModule, IntroExampleComponent],
  template: `
    <div class="page-container">
      <h1>01 - Introduzione ad Angular</h1>

      <mat-card class="lead">
        <mat-card-content>
          <p>
            Questa pagina introduce i concetti fondamentali di Angular e fornisce un orientamento
            pratico per partire con progetti moderni basati su <strong>standalone components</strong>,
            la modalità <strong>zoneless</strong> e l'uso delle <strong>Signals</strong> per lo stato reattivo.
            Ogni sezione include suggerimenti per prompt efficaci da usare con GitHub Copilot.
          </p>
        </mat-card-content>
      </mat-card>

      <mat-divider></mat-divider>

      <section class="section">
        <h2>Struttura generale dei progetti moderni</h2>
        <p>Un progetto Angular moderno (standalone-by-default) tende ad avere questa struttura semplificata:</p>
        <pre><code>src/
  main.ts           # bootstrap dell'app
  app/
    app.config.ts   # provider globali (router, http, zoneless, ecc.)
    app.ts          # root standalone component
    app.html        # layout principale (toolbar, sidenav, outlet)
    app.routes.ts   # definizione delle rotte
    pages/          # cartella dei singoli capitoli / pagine
      intro/
        intro.component.ts
        example-intro.component.ts
  styles.scss       # stile globale (import theme Material)
angular.json
package.json</code></pre>

        <p>Consigli pratici:</p>
        <mat-list>
          <mat-list-item><strong>Preferisci componenti standalone</strong> per ridurre boilerplate e centralizzazione di moduli.</mat-list-item>
          <mat-list-item><strong>Centralizza providers</strong> (es. HTTP, animations, zoneless) in <code>app.config.ts</code>.</mat-list-item>
          <mat-list-item><strong>Organizza le pagine</strong> sotto <code>src/app/pages/</code> in cartelle con componenti, template e stili co-localizzati.</mat-list-item>
        </mat-list>

        <h3>Prompt Copilot — suggerimenti per questa sezione</h3>
        <p>Prompt efficaci per generare struttura e boilerplate:</p>
        <pre><code>"Create a standalone Angular app layout: root component with a fixed top toolbar, a Material sidenav, and a router-outlet. Use Angular 21, include provideZonelessChangeDetection in app.config.ts and provideAnimations()."</code></pre>
        <p>Consigli per il prompt: specifica la versione Angular, menziona 'standalone components' e quali provider vuoi configurare.</p>
      </section>

      <section class="section">
        <h2>Modalità Zoneless</h2>
        <p>
          La modalità <strong>zoneless</strong> rimuove la dipendenza da <em>NgZone</em> per il change detection.
          In pratica si evita che Angular esegua rilevamenti globali ad ogni evento asincrono; il controllo
          dello stato e la notifica delle view avvengono in modo più esplicito e locale (es. segnali o chiamate
          manuali quando necessario).
        </p>

        <p><strong>Perché preferire zoneless in questo progetto</strong>:</p>
        <mat-list>
          <mat-list-item>Maggiore controllo sulle performance e minor over-rendering nelle applicazioni complesse.</mat-list-item>
          <mat-list-item>Semplifica l'adozione delle Signals come fonte di verità locale e rende il flusso dei dati più prevedibile.</mat-list-item>
          <mat-list-item>Favorisce pattern espliciti di aggiornamento (utile per learning e debugging).</mat-list-item>
        </mat-list>

        <p>Esempio di provider in <code>app.config.ts</code>:</p>
        <pre><code>import &#123; provideZonelessChangeDetection &#125; from '@angular/core';

export const appConfig = &#123;
  providers: [
    provideZonelessChangeDetection(),
    provideAnimations(),
    provideHttpClient(withFetch())
  ]
&#125;;</code></pre>

        <h3>Prompt Copilot — zoneless</h3>
        <pre><code>"Add provideZonelessChangeDetection() to app.config.ts and explain the trade-offs of using zoneless change detection versus NgZone."</code></pre>
        <p>Specificare "explain trade-offs" nella prompt aiuta Copilot a generare commenti/descrizioni utili oltre al codice.</p>
      </section>

      <mat-divider></mat-divider>

      <section class="section">
        <h2>Signals vs Observables — primo orientamento</h2>
        <p>
          Le <strong>Signals</strong> sono primitive reattive sincrone pensate per lo stato locale dei componenti:
          offrono aggiornamenti immediati e semplicità nella composizione di stato derivato tramite <code>computed()</code>.
        </p>

        <p>Gli <strong>Observables</strong> (RxJS) sono stream asincroni potenti, ideali per I/O, eventi e pipeline complesse.
          Non sono sostituibili in tutte le situazioni, ma per la maggior parte dello stato UI locale le Signals sono più concise.
        </p>

        <h3>Esempio comparativo</h3>
        <p>Contatore semplice con Signal:</p>
        <pre><code>import &#123; signal &#125; from '@angular/core';

      const counter = signal(0);
      counter.update(c =&gt; c + 1);
      </code></pre>

        <p>Contatore semplice con Observable (BehaviorSubject):</p>
        <pre><code>import &#123; BehaviorSubject &#125; from 'rxjs';

      const counter$ = new BehaviorSubject(0);
      counter$.next(counter$.value + 1);
      </code></pre>

        <p><strong>Quando usare cosa</strong>:</p>
        <mat-list>
          <mat-list-item><strong>Signals:</strong> stato locale, derived state, semplicità di accesso diretto in template.</mat-list-item>
          <mat-list-item><strong>Observables:</strong> stream asincroni, integrazione con HTTP, WebSocket, operazioni di trasformazione complesse.</mat-list-item>
        </mat-list>

        <h3>Prompt Copilot — signals vs observables</h3>
        <pre><code>"Generate an example comparing Signals and RxJS Observables: show a simple counter implemented with a signal and with a BehaviorSubject, and include a paragraph explaining when to choose each approach."</code></pre>

        <mat-divider></mat-divider>

        <h2>Esempio live: Counter con Signals</h2>
        <p>Questo piccolo componente mostra come usare le Signals per lo stato locale e come
        consumare un servizio semplice (DI).</p>

        <app-intro-example></app-intro-example>
      </section>

      <section class="section">
        <h2>Risorse utili</h2>
        <mat-list>
          <mat-list-item>Documentazione ufficiale: <a href="https://angular.io" target="_blank">angular.io</a></mat-list-item>
          <mat-list-item>Signals guide e API reference nella documentazione Angular 21+</mat-list-item>
        </mat-list>
      </section>

    </div>
  `,
  styles: [`
    .page-container { max-width: 980px; margin: 2rem auto; padding: 1rem; }
    .section { margin-top: 1.5rem; }
    .lead { margin-bottom: 1rem }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class IntroComponent {}
