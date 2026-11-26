import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import {
  PreloadAllModules,
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withPreloading,
} from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      // Parámetros de la ruta, query params, data y resolvers
      // Si el componente tiene un input con el mismo nombre que el parámetro que llega por la url => rellénalo
      withComponentInputBinding(),
      // Tras arrancar, descarga en segundo plano las rutas (lazy)
      withPreloading(PreloadAllModules),
      // Al cambiar de ruta vuelve arriba del todo
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled' }),
    ),
    // Consumo de datos desde un archivo JSON local (mock JSON)
    provideHttpClient(withFetch()),
  ],
};
