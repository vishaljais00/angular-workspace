import { Component, signal, OnInit, inject, Input, OnChanges, SimpleChanges } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { WidgetPropsService } from './services/widget-props.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit, OnChanges {
  @Input() config?: string;
  @Input() href?: string;
  @Input() id?: string;

  protected readonly title = signal('app-one');
  protected readonly buildBaseHref = signal<string>('');
  private router = inject(Router);
  private propsService = inject(WidgetPropsService);

  // Expose props for template
  readonly widgetConfig = this.propsService.config;
  readonly widgetHref = this.propsService.href;
  readonly widgetId = this.propsService.id;

  ngOnInit() {
    // Initialize props
    if (this.config) this.propsService.setConfig(this.config);
    if (this.href) this.propsService.setHref(this.href);
    if (this.id) this.propsService.setId(this.id);

    // Get the base href that was set at build time
    const baseElement = document.querySelector('base');
    if (baseElement) {
      const href = baseElement.getAttribute('href') || '/';
      this.buildBaseHref.set(href);
      console.log('🔗 Base href from build:', href);
    }

    // Handle initial navigation based on href
    this.handleHrefNavigation();
  }

  ngOnChanges(changes: SimpleChanges) {
    // Update props when they change from host
    if (changes['config'] && !changes['config'].firstChange) {
      this.propsService.setConfig(changes['config'].currentValue);
    }
    if (changes['href'] && !changes['href'].firstChange) {
      this.propsService.setHref(changes['href'].currentValue);
      this.handleHrefNavigation();
    }
    if (changes['id'] && !changes['id'].firstChange) {
      this.propsService.setId(changes['id'].currentValue);
    }
  }

  private handleHrefNavigation() {
    const currentHref = this.propsService.href();
    
    if (!currentHref || currentHref === '') {
      // Empty href - navigate to root/employees
      if (window.location.hash === '' || window.location.hash === '#/') {
        this.router.navigate(['/employees']);
      }
    } else if (currentHref.startsWith('http://') || currentHref.startsWith('https://')) {
      // External URL - open in new tab
      console.log('🌐 External URL detected, opening in new tab:', currentHref);
      window.open(currentHref, '_blank');
    } else {
      // Internal route - navigate within app
      const route = currentHref.startsWith('/') ? currentHref : '/' + currentHref;
      console.log('🔗 Internal route detected, navigating to:', route);
      this.router.navigate([route]);
    }
  }
}
