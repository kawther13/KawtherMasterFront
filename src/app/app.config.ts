import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';

import { provideRouter } from '@angular/router';

 

import { routes } from './app.routes';

import { HTTP_INTERCEPTORS, provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';

import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

import { WebsocketService } from './service/websocket.service';

import { tokenInterceptorFn } from './interceptors/token.interceptor';

 

export const appConfig: ApplicationConfig = {

  providers: [

    provideZoneChangeDetection({ eventCoalescing: true }),

    provideRouter(routes),

    provideHttpClient(

      withFetch(),

      withInterceptors([tokenInterceptorFn]) // <-- Ajoute ici

    ),    provideAnimationsAsync(),

  ]

};

 