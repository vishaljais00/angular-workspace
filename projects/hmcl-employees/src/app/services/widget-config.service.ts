import { Injectable, signal } from '@angular/core';

export interface WidgetConfig {
  theme?: string;
  language?: string;
  maxItems?: number;
  features?: string[];
  [key: string]: any; // Allow additional properties
}

@Injectable({
  providedIn: 'root'
})
export class WidgetConfigService {
  // Store widget ID
  private widgetId = signal<string>('');
  
  // Store widget configuration
  private config = signal<WidgetConfig>({});
  
  // Store href
  private href = signal<string>('/');
  
  // Public readonly signals
  readonly id = this.widgetId.asReadonly();
  readonly configuration = this.config.asReadonly();
  readonly currentHref = this.href.asReadonly();
  
  // Update methods
  setWidgetId(id: string) {
    this.widgetId.set(id);
    console.log('💾 Widget ID stored:', id);
  }
  
  setConfig(configString: string) {
    try {
      const parsed = JSON.parse(configString);
      this.config.set(parsed);
      console.log('💾 Config stored:', parsed);
    } catch (e) {
      console.error('❌ Failed to parse config:', e);
    }
  }
  
  setHref(href: string) {
    this.href.set(href);
    console.log('💾 Href stored:', href);
  }
  
  // Getter methods
  getTheme(): string {
    return this.config().theme || 'light';
  }
  
  getLanguage(): string {
    return this.config().language || 'en';
  }
  
  getMaxItems(): number {
    return this.config().maxItems || 10;
  }
  
  getFeatures(): string[] {
    return this.config().features || [];
  }
  
  hasFeature(feature: string): boolean {
    return this.getFeatures().includes(feature);
  }
}
