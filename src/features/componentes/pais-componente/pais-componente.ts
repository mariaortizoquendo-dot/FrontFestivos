import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ColumnMode, NgxDatatableModule } from '@swimlane/ngx-datatable';
import { Pais } from '../../../shared/entidades/Pais';
import { PaisServicio } from '../../../core/servicio/pais-servicio';
import { PaisEditarComponente } from '../pais-editar-componente/pais-editar-componente';
import { DecidirComponente } from '../../../shared/componentes/decidir-componente/decidir-componente';
import { ReferenciasMaterialModule } from '../../../shared/modulos/referencias-material.module';

@Component({
  selector: 'app-pais-componente',
  imports: [ReferenciasMaterialModule, FormsModule, NgxDatatableModule],
  templateUrl: './pais-componente.html',
  styleUrl: './pais-componente.css',
})
export class PaisComponente {
  public textoBusqueda: string = '';
  public paises: Pais[] = [];
  public paisEscogido: Pais | undefined;
  public indicePaisEscogido: number = -1;

  public columnas = [{ name: 'Nombre', prop: 'nombre' }];
  public modoColumna = ColumnMode;

  constructor(
    private paisServicio: PaisServicio,
    private dialogoServicio: MatDialog,
  ) {}

  ngOnInit() {
    this.listar();
  }

  public escoger(event: any) {
    if (event.type == 'click') {
      this.paisEscogido = event.row;
      this.indicePaisEscogido = this.paises.findIndex((p) => p == this.paisEscogido);
    }
  }

  public listar() {
    this.paisServicio.listar().subscribe({
      next: (respuesta) => {
        this.paises = respuesta.sort((a, b) => a.nombre.localeCompare(b.nombre));
      },
      error: (error) => window.alert(error.message),
    });
  }

  public buscar() {
    if (this.textoBusqueda.length == 0) {
      this.listar();
    } else {
      this.paisServicio.buscar(this.textoBusqueda).subscribe({
        next: (response) => (this.paises = response),
        error: (error) => window.alert(error.message),
      });
    }
  }

  public agregar() {
    const dialogo = this.dialogoServicio.open(PaisEditarComponente, {
      width: '450px',
      height: '240px',
      data: {
        encabezado: 'Agregando País',
        pais: { id: 0, nombre: '' },
      },
      disableClose: true,
    });
    dialogo.afterClosed().subscribe({
      next: (datos) => {
        if (datos) {
          this.paisServicio.agregar(datos.pais).subscribe({
            next: (respuesta) => {
              this.textoBusqueda = respuesta.nombre;
              this.buscar();
            },
            error: (error) => window.alert(error.message),
          });
        }
      },
    });
  }

  public modificar() {
    if (this.paisEscogido) {
      const dialogo = this.dialogoServicio.open(PaisEditarComponente, {
        width: '450px',
        height: '240px',
        data: {
          encabezado: `Editando el país [${this.paisEscogido.nombre}]`,
          pais: { ...this.paisEscogido },
        },
        disableClose: true,
      });
      dialogo.afterClosed().subscribe({
        next: (datos) => {
          if (datos) {
            this.paisServicio.modificar(datos.pais).subscribe({
              next: (respuesta) => {
                this.paises[this.indicePaisEscogido] = respuesta;
              },
              error: (error) => window.alert(error.message),
            });
          }
        },
      });
    } else {
      window.alert('Debe escoger un País');
    }
  }

  public verificarEliminar() {
    if (this.paisEscogido) {
      const dialogo = this.dialogoServicio.open(DecidirComponente, {
        width: '400px',
        height: '200px',
        data: {
          encabezado: `¿Está seguro de eliminar el país [${this.paisEscogido.nombre}]?`,
          id: this.paisEscogido.id,
        },
        disableClose: true,
      });
      dialogo.afterClosed().subscribe({
        next: (datos) => {
          if (datos) {
            this.paisServicio.eliminar(datos.id).subscribe({
              next: () => this.listar(),
              error: (error) => window.alert(error.message),
            });
          }
        },
      });
    } else {
      window.alert('Debe escoger un País');
    }
  }
}
