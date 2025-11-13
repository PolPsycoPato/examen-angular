import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./components/home/home').then((h) => h.Home) },

  {
    path: 'api/cubos/cubosmarca/:marca',
    loadComponent: () =>
      import('./components/cubo-details/cubo-details').then((s) => s.CuboDetails),
  },

  { path: 'cubos', loadComponent: () => import('./components/cubos/cubos').then((c) => c.Cubos) },
  {
    path:'marca/:marca',
    loadComponent:() => import('./components/cubo-details/cubo-details').then(h => h.CuboDetails)
},


];
