import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ColumnMode, NgxDatatableModule } from '@swimlane/ngx-datatable';
import { TipoFestivo } from '../../../shared/entidades/TipoFestivo';
import { TipoFestivoServicio } from '../../../core/servicio/tipo-festivo-servicio';
import { TipoFestivoEditarComponente } from '../tipo-festivo-editar-componente/tipo-festivo-editar-componente';
import { DecidirComponente } from '../../../shared/componentes/decidir-componente/decidir-componente';
import { ReferenciasMaterialModule } from '../../../shared/modulos/referencias-material.module';

@Component({
  selector: 'app-tipo-festivo-componente',
  imports: [ReferenciasMaterialModule, FormsModule, NgxDatatableModule],
  templateUrl: './tipo-festivo-componente.html',
  styleUrl: './tipo-festivo-componente.css',
})
export class TipoFestivoComponente {
  public textoBusqueda: string = '';
  public tipos: TipoFestivo[] = [];
  public tipoEscogido: TipoFestivo | undefined;
  public indiceTipoEscogido: number = -1;

  public columnas = [{ name: 'Tipo', prop: 'tipo' }];
  public modoColumna = ColumnMode;

  constructor(
    private tipoFestivoServicio: TipoFestivoServicio,
    private dialogoServicio: MatDialog,
  ) {}

  ngOnInit() {
    this.listar();
  }

  public escoger(event: any) {
    if (event.type == 'click') {
      this.tipoEscogido = event.row;
      this.indiceTipoEscogido = this.tipos.findIndex((t) => t == this.tipoEscogido);
    }
  }

  public listar() {
    this.tipoFestivoServicio.listar().subscribe({
      next: (respuesta) => {
        this.tipos = respuesta.sort((a, b) => a.tipo.localeCompare(b.tipo));
      },
      error: (error) => window.alert(error.message),
    });
  }

  public buscar() {
    if (this.textoBusqueda.length == 0) {
      this.listar();
    } else {
      this.tipoFestivoServicio.buscar(this.textoBusqueda).subscribe({
        next: (response) => (this.tipos = response),
        error: (error) => window.alert(error.message),
      });
    }
  }

  public agregar() {
    const dialogo = this.dialogoServicio.open(TipoFestivoEditarComponente, {
      width: '450px',
      height: '240px',
      data: {
        encabezado: 'Agregando Tipo de Festivo',
        tipoFestivo: { id: 0, tipo: '' },
      },
      disableClose: true,
    });
    dialogo.afterClosed().subscribe({
      next: (datos) => {
        if (datos) {
          this.tipoFestivoServicio.agregar(datos.tipoFestivo).subscribe({
            next: (respuesta) => {
              this.textoBusqueda = respuesta.tipo;
              this.buscar();
            },
            error: (error) => window.alert(error.message),
          });
        }
      },
    });
  }

  public modificar() {
    if (this.tipoEscogido) {
      const dialogo = this.dialogoServicio.open(TipoFestivoEditarComponente, {
        width: '450px',
        height: '240px',
        data: {
          encabezado: `Editando el tipo [${this.tipoEscogido.tipo}]`,
          tipoFestivo: { ...this.tipoEscogido },
        },
        disableClose: true,
      });
      dialogo.afterClosed().subscribe({
        next: (datos) => {
          if (datos) {
            this.tipoFestivoServicio.modificar(datos.tipoFestivo).subscribe({
              next: (respuesta) => {
                this.tipos[this.indiceTipoEscogido] = respuesta;
              },
              error: (error) => window.alert(error.message),
            });
          }
        },
      });
    } else {
      window.alert('Debe escoger un Tipo de Festivo');
    }
  }

  public verificarEliminar() {
    if (this.tipoEscogido) {
      const dialogo = this.dialogoServicio.open(DecidirComponente, {
        width: '400px',
        height: '200px',
        data: {
          encabezado: `¿Está seguro de eliminar el tipo [${this.tipoEscogido.tipo}]?`,
          id: this.tipoEscogido.id,
        },
        disableClose: true,
      });
      dialogo.afterClosed().subscribe({
        next: (datos) => {
          if (datos) {
            this.tipoFestivoServicio.eliminar(datos.id).subscribe({
              next: () => this.listar(),
              error: (error) => window.alert(error.message),
            });
          }
        },
      });
    } else {
      window.alert('Debe escoger un Tipo de Festivo');
    }
  }
}

