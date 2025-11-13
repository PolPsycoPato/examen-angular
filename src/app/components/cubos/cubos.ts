import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { Cubo } from '../../interfaces/cubo';
import { cubosService } from '../../services/cubos.service';

@Component({
  selector: 'app-cubos',
  imports: [],
  templateUrl: './cubos.html',
})
export class Cubos implements OnInit {
  private cubosService = inject(cubosService);
  cubos = signal<Cubo[]>([]);

  ngOnInit(): void {
    this.getCubos();
  }

  getCubos() {
    this.cubosService
      .getCubos()
      .pipe(tap((respuesta) => this.cubos.set(respuesta)))
      .subscribe();
  }
}
