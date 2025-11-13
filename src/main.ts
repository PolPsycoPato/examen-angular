import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { importProvidersFrom } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';

bootstrapApplication(App, {
  providers: [
    importProvidersFrom(HttpClientModule),      // Para servicios HTTP
    importProvidersFrom(ReactiveFormsModule),   // Para formularios reactivos
    provideRouter(routes),                   // Para routing
  ],
}).catch(err => console.error(err));
