import { Component, signal } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { ReferenciasMaterialModule } from '../shared/modulos/referencias-material.module';
import { Usuario } from '../shared/entidades/uimport { TestBed } from '@angular/core/testing';

import { UsuarioServicio } from './usuario-servicio';

describe('UsuarioServicio', () => {
  let service: UsuarioServicio;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UsuarioServicio);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});suario';
import { UsuarioServicio } from '../core/servicio/usuario-servicio';
import { AutorizacionServicio } from '../core/servicio/autorizacion-servicio';
import { LoginComponente } from '../features/componentes/login-componente/login-componente';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule, ReferenciasMaterialModule, NgIf, NgFor],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('Festivos');

  public usuarioActual: Usuario | null = null;

  public opciones = [
    { titulo: 'Calendario', url: 'calendario', icono: 'iconos/Calendario.png' },
    { titulo: 'Festivos', url: 'festivos', icono: 'iconos/Festivo.png' },
    { titulo: 'Países', url: 'paises', icono: 'iconos/Pais.png' },
    { titulo: 'Tipos de Festivo', url: 'tipos', icono: 'iconos/TipoFestivo.png' },
  ];

  constructor(
    private dialogServicio: MatDialog,
    private usuarioServicio: UsuarioServicio,
    private autorizacionServicio: AutorizacionServicio,
    private router: Router,
  ) {}

  abrirLogin(): void {
    const dialogRef = this.dialogServicio.open(LoginComponente, {
      width: '400px',
      height: '300px',
      data: { usuario: '', clave: '' },
    });

    dialogRef.afterClosed().subscribe((datos) => {
      if (datos) {
        this.usuarioServicio.iniciarSesion(datos.usuario, datos.clave).subscribe({
          next: (response) => {
            this.usuarioActual = response.usuario;
            if (typeof window !== 'undefined') {
              localStorage.setItem('usuarioActual', JSON.stringify(this.usuarioActual));
            }
            this.autorizacionServicio.guardarToken(response.token);
          },
          error: (error) => {
            window.alert(error.message);
          },
        });
      }
    });
  }

  cerrarSesion(): void {
    this.usuarioActual = null;
    this.autorizacionServicio.cerrarSesion();
    if (typeof window !== 'undefined') {
      localStorage.removeItem('usuarioActual');
    }
    this.router.navigate(['/inicio']);
  }
}
