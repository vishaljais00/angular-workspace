import { Component, signal, Input, OnInit, OnChanges, SimpleChanges, inject } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { WidgetConfigService } from './services/widget-config.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit, OnChanges {
  protected readonly title = signal('HMCL Employee Management');
  
  // Inject the widget config service and router
  private widgetConfigService = inject(WidgetConfigService);
  private router = inject(Router);
  
  // Web component attributes
  @Input() id: string = '';
  @Input() config: string = '{}';
  @Input() href: string = '/';
  
  // Parsed config object
  protected configData = signal<any>({});
  
  ngOnInit() {
    this.storeWidgetAttributes();
  }
  
  ngOnChanges(changes: SimpleChanges) {
    // Handle attribute changes from parent
    if (changes['id'] && changes['id'].currentValue) {
      this.widgetConfigService.setWidgetId(changes['id'].currentValue);
    }
    
    if (changes['config'] && changes['config'].currentValue) {
      this.widgetConfigService.setConfig(changes['config'].currentValue);
      this.parseConfig();
    }
    
    if (changes['href'] && changes['href'].currentValue) {
      this.widgetConfigService.setHref(changes['href'].currentValue);
    }
  }
  
  private storeWidgetAttributes() {
    // Store initial attributes in the service
    if (this.id) {
      this.widgetConfigService.setWidgetId(this.id);
    }
    
    if (this.config) {
      this.widgetConfigService.setConfig(this.config);
      this.parseConfig();
    }
    
    if (this.href) {
      this.widgetConfigService.setHref(this.href);
    }
    
    console.log('📦 HMCL Employees Widget Initialized');
    console.log('  ID:', this.widgetConfigService.id());
    console.log('  Config:', this.widgetConfigService.configuration());
    console.log('  Href:', this.widgetConfigService.currentHref());
    
    // Trigger initial navigation
    this.router.initialNavigation();
    
    // Navigate to root route to load the EmployeeListComponent
    setTimeout(() => {
      this.router.navigate(['/']);
      console.log('🔄 Router navigation triggered to: /');
    }, 0);
  }
  
  private parseConfig() {
    try {
      this.configData.set(JSON.parse(this.config));
    } catch (e) {
      console.error('Failed to parse config:', e);
      this.configData.set({});
    }
  }
}
