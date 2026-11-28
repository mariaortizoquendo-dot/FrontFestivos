import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { CoreModulo } from './app/core/core.modulo';
import { TOKEN_CLAVE } from './app/core/servicio/autorizacion-servicio';

if (typeof window !== 'undefined') {
  localStorage.removeItem(TOKEN_CLAVE);
  // localStorage.removeItem('usuarioActual');
}

bootstrapApplication(App, {
  ...appConfig,
  providers: [...appConfig.providers!, importProvidersFrom(CoreModulo)],
}).catch((err) => console.error(err));
