import { Component, inject, OnInit, signal } from '@angular/core';
import { cubosService } from '../../services/cubos.service';
import { Cubo } from '../../interfaces/cubo';
import { tap } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-cubo-details',
  imports: [],
  templateUrl: './cubo-details.html',
})
export class CuboDetails implements OnInit {
  private cubosService = inject(cubosService);
 private route = inject(Router);
  private routerActive = inject(ActivatedRoute);
  

  cubos = signal<Cubo[]>([]);
  busqueda: string = '';

  ngOnInit(): void {
    this.routerActive.paramMap.subscribe((parametros) => {
      const marcaParametro = parametros.get('marca') ?? '';
      this.busqueda = marcaParametro;
      if (this.busqueda != '') {
        this.getCuboByMarca(this.busqueda);
      }
    });
  }

  getCuboByMarca(marcaCubo: string) {
    this.cubosService
      .getCubosByMarca(marcaCubo)
      .pipe(tap((respuesta) => this.cubos.set(respuesta)))
      .subscribe();
  }
}
