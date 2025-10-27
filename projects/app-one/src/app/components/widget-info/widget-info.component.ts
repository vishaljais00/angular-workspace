import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { WidgetPropsService } from '../../services/widget-props.service';

@Component({
  selector: 'app-widget-info',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './widget-info.component.html',
  styleUrl: './widget-info.component.css'
})
export class WidgetInfoComponent {
  private propsService = inject(WidgetPropsService);

  config = this.propsService.config;
  href = this.propsService.href;
  id = this.propsService.id;

  // Computed properties for display
  configJson = computed(() => JSON.stringify(this.config(), null, 2));
  featuresList = computed(() => this.config().features || []);
  hasConfig = computed(() => Object.keys(this.config()).length > 0);
  
  // Get base href from document
  buildBaseHref = computed(() => {
    const baseElement = document.querySelector('base');
    return baseElement?.getAttribute('href') || '/';
  });
  
  fullUrl = computed(() => {
    const base = this.buildBaseHref();
    const hash = window.location.hash;
    return base !== '/' ? `${base}${hash}` : hash;
  });
}
