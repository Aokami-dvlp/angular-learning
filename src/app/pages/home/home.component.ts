import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';

interface PageInfo {
  route: string;
  title: string;
  description: string;
  icon: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule, MatListModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent {
  pages: PageInfo[] = [
    {
      route: '/intro',
      title: '01 - Introduzione ad Angular',
      description: 'Panoramica di Angular, struttura progetto, CLI e concetti fondamentali.',
      icon: 'info',
      difficulty: 'Beginner'
    },
    {
      route: '/signals',
      title: '02 - Signals & Reactive State',
      description: 'Scopri Signals, computed() e effect() per gestire lo stato reattivo.',
      icon: 'electrical_services',
      difficulty: 'Beginner'
    },
    {
      route: '/change-detection',
      title: '03 - Change Detection',
      description: 'Default strategy, OnPush, zoneless e best practices.',
      icon: 'sync',
      difficulty: 'Intermediate'
    },
    {
      route: '/components',
      title: '04 - Componenti & Template',
      description: 'Lifecycle hooks, @Input/@Output, standalone components.',
      icon: 'dashboard',
      difficulty: 'Beginner'
    },
    {
      route: '/di-services',
      title: '05 - Dependency Injection & Services',
      description: 'DI container, provider scope, hierarchical DI, singletons.',
      icon: 'layers',
      difficulty: 'Intermediate'
    },
    {
      route: '/routing',
      title: '06 - Routing & Navigation',
      description: 'RouterModule, lazy routes, route params, guardi.',
      icon: 'navigation',
      difficulty: 'Intermediate'
    },
    {
      route: '/forms',
      title: '07 - Forms',
      description: 'Template-driven vs Reactive Forms, validation, error handling.',
      icon: 'assignment',
      difficulty: 'Intermediate'
    },
    {
      route: '/http',
      title: '08 - HttpClient & Fetch',
      description: 'HTTP requests, withFetch(), gestione errori, interceptors.',
      icon: 'cloud_download',
      difficulty: 'Intermediate'
    },
    {
      route: '/rxjs',
      title: '09 - RxJS & Observables',
      description: 'Observables, operators, Subjects, integrazione con Signals.',
      icon: 'stream',
      difficulty: 'Intermediate'
    },
    {
      route: '/styling',
      title: '10 - Styling & Material',
      description: 'Angular Material, theming, CSS scoping, accessibility.',
      icon: 'palette',
      difficulty: 'Beginner'
    },
    {
      route: '/state-mgmt',
      title: '11 - State Management',
      description: 'Patterns, NgRx basics, semplice store con Signals.',
      icon: 'storage',
      difficulty: 'Advanced'
    },
    {
      route: '/testing',
      title: '12 - Testing',
      description: 'Unit test componenti, servizi, testing practices.',
      icon: 'bug_report',
      difficulty: 'Intermediate'
    },
    {
      route: '/performance',
      title: '13 - Performance & Best Practices',
      description: 'Lazy loading, change detection tuning, bundle size.',
      icon: 'speed',
      difficulty: 'Advanced'
    },
    {
      route: '/ssr',
      title: '14 - SSR & Hydration',
      description: 'Server-side rendering, provideClientHydration, strategie.',
      icon: 'dns',
      difficulty: 'Advanced'
    },
    {
      route: '/advanced',
      title: '15 - Esempi Avanzati',
      description: 'Dialogs, overlays, dynamic components, microfrontends.',
      icon: 'star',
      difficulty: 'Advanced'
    }
  ];

  expandedIndex = signal<number | null>(null);

  togglePage(index: number) {
    this.expandedIndex.update(current => current === index ? null : index);
  }

  getDifficultyColor(difficulty: string): string {
    switch (difficulty) {
      case 'Beginner': return 'accent';
      case 'Intermediate': return 'primary';
      case 'Advanced': return 'warn';
      default: return 'primary';
    }
  }
}
