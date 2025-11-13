import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { Observable, tap } from 'rxjs';
import { Cubo } from '../interfaces/cubo';

@Injectable({ providedIn: 'root' })
export class cubosService {
  private http = inject(HttpClient);
  private apiCubosUrl = environment.apiCubosUrl;

  getCubos(): Observable<Cubo[]> {
    let solicitud = '/api/Cubos';

    return this.http
      .get<Cubo[]>(this.apiCubosUrl + solicitud)
      .pipe(tap((respuesta) => console.log(respuesta)));
  }

  getMarcasDeCubos(): Observable<any> {
    let solicitud = '/api/Cubos/Marcas';

    return this.http
      .get<any>(this.apiCubosUrl + solicitud)
      .pipe(tap((respuesta) => console.log(respuesta)));
  }

  getCubosByMarca(marcaCubo: string): Observable<Cubo[]> {
    let solicitud = '/api/Cubos/CubosMarca/';
    return this.http
      .get<Cubo[]>(this.apiCubosUrl + solicitud + marcaCubo)
      .pipe(tap((respuesta) => console.log('Cubo por Marca' + respuesta)));
  }
}
