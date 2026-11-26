import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withPreloading,
  PreloadAllModules,
} from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      // Los parámetros de ruta, query params y datos de resolvers llegan a los
      // inputs del componente si se llaman igual (patrón de clase).
      withComponentInputBinding(),
      // Tras arrancar, descarga en segundo plano los chunks lazy.
      withPreloading(PreloadAllModules),
      // Con datos que llegan por HTTP, restaurar la posición anterior es poco fiable
      // (se calcula antes de que existan las tarjetas): cada navegación empieza arriba.
      withInMemoryScrolling({ scrollPositionRestoration: 'top' }),
    ),
    provideHttpClient(withFetch()),
  ],
};
