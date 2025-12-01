import { Component, signal, ChangeDetectionStrategy, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatSidenav } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatNavList } from '@angular/material/list';

interface NavItem {
  label: string;
  route: string;
  icon: string;
  category: string;
}

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    MatButtonModule,
    MatIconModule,
    MatListModule,
    MatSidenavModule,
    MatToolbarModule,
    MatNavList
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App implements AfterViewInit {
  @ViewChild('sidenav') private sidenav?: MatSidenav;
  protected title = signal('Angular Learning Encyclopedia');
  protected sidenavOpen = signal(true);

  ngAfterViewInit() {
    if (this.sidenav) {
      this.sidenav.open();
    }
  }

  protected navItems: NavItem[] = [
    { label: 'Home', route: '/', icon: 'home', category: 'Main' },
    { label: '01 Introduzione', route: '/intro', icon: 'info', category: 'Basics' },
    { label: '02 Componenti', route: '/components', icon: 'dashboard', category: 'Basics' },
    { label: '03 Data Binding', route: '/data-binding', icon: 'link', category: 'Basics' },
    { label: '04 Directives', route: '/directives', icon: 'schema', category: 'Basics' },
    { label: '05 Input & Output', route: '/input-output', icon: 'call_made', category: 'Basics' },
    { label: '06 Change Detection', route: '/change-detection', icon: 'sync', category: 'Basics' },
    { label: '07 Signals', route: '/signals', icon: 'electrical_services', category: 'Basics' },
    { label: '08 DI & Services', route: '/di-services', icon: 'layers', category: 'Intermediate' },
    { label: '09 Routing', route: '/routing', icon: 'navigation', category: 'Intermediate' },
    { label: '10 Forms', route: '/forms', icon: 'assignment', category: 'Intermediate' },
    { label: '11 HttpClient', route: '/http', icon: 'cloud_download', category: 'Intermediate' },
    { label: '12 RxJS', route: '/rxjs', icon: 'stream', category: 'Intermediate' },
    { label: '13 Styling', route: '/styling', icon: 'palette', category: 'Intermediate' },
    { label: '14 State Mgmt', route: '/state-mgmt', icon: 'storage', category: 'Advanced' },
    { label: '15 Testing', route: '/testing', icon: 'bug_report', category: 'Advanced' },
    { label: '16 Performance', route: '/performance', icon: 'speed', category: 'Advanced' },
    { label: '17 SSR', route: '/ssr', icon: 'dns', category: 'Advanced' },
    { label: '18 Avanzati', route: '/advanced', icon: 'star', category: 'Advanced' }
  ];

  protected categories = signal<Set<string>>(new Set(['Main', 'Basics', 'Intermediate', 'Advanced']));

  toggleSidenav() {
    if (this.sidenav) {
      this.sidenav.toggle();
    }
  }

  closeSidenav() {
    if (this.sidenav) {
      this.sidenav.close();
    }
  }

  sidenavOpenedChange(open: boolean) {
    this.sidenavOpen.set(!!open);
  }

  getItemsByCategory(category: string): NavItem[] {
    return this.navItems.filter(item => item.category === category);
  }
}
