import { bootstrapApplication, createApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { createCustomElement } from '@angular/elements';
  
(async () => {
  const app = await createApplication(appConfig);
  const injector = app.injector;

  const customElement = createCustomElement(App, { injector });
  customElements.define('hmcl-employees-widget', customElement);
})();
