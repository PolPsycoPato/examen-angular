import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { cubosService } from '../../services/cubos.service';
import { Cubo } from '../../interfaces/cubo';
import { tap } from 'rxjs';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.html',
})
export class Navbar implements OnInit{
  isOpen = false;

  private cubosService = inject(cubosService);

  cubos = signal<Cubo[]>([]);

ngOnInit(): void {
 this.getMarcasDeCubos();
}

 getMarcasDeCubos() {
    this.cubosService
      .getMarcasDeCubos()
      .pipe(tap((respuesta) => this.cubos.set(respuesta)))
      .subscribe();
  }

}
