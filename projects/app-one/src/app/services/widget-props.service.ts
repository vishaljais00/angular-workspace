import { Injectable, signal } from '@angular/core';

export interface WidgetConfig {
  theme?: string;
  language?: string;
  maxItems?: number;
  features?: string[];
  [key: string]: any;
}

@Injectable({
  providedIn: 'root'
})
export class WidgetPropsService {
  // Signals for reactive props
  private _config = signal<WidgetConfig>({});
  private _href = signal<string>('');
  private _id = signal<string>('');

  // Readonly access
  readonly config = this._config.asReadonly();
  readonly href = this._href.asReadonly();
  readonly id = this._id.asReadonly();

  setConfig(config: string | WidgetConfig) {
    try {
      if (typeof config === 'string') {
        this._config.set(JSON.parse(config));
      } else {
        this._config.set(config);
      }
      console.log('✅ Config updated:', this._config());
    } catch (e) {
      console.error('❌ Failed to parse config:', e);
    }
  }

  setHref(href: string) {
    this._href.set(href);
    console.log('✅ Href updated:', href);
  }

  setId(id: string) {
    this._id.set(id);
    console.log('✅ ID updated:', id);
  }
}
