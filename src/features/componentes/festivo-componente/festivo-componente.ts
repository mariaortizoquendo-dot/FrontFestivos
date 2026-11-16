import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ColumnMode, NgxDatatableModule } from '@swimlane/ngx-datatable';
import { Festivo } from '../../../shared/entidades/Festivo';
import { Pais } from '../../../shared/entidades/Pais';
import { TipoFestivo } from '../../../shared/entidades/TipoFestivo';
import { FestivoServicio } from '../../../core/servicio/festivo-servicio';
import { PaisServicio } from '../../../core/servicio/pais-servicio';
import { TipoFestivoServicio } from '../../../core/servicio/tipo-festivo-servicio';
import { FestivoEditarComponente } from '../festivo-editar-componente/festivo-editar-componente';
import { DecidirComponente } from '../../../shared/componentes/decidir-componente/decidir-componente';
import { ReferenciasMaterialModule } from '../../../shared/modulos/referencias-material.module';

@Component({
  selector: 'app-festivo-componente',
  imports: [ReferenciasMaterialModule, FormsModule, NgxDatatableModule],
  templateUrl: './festivo-componente.html',
  styleUrl: './festivo-componente.css',
})
export class FestivoComponente {
  public textoBusqueda: string = '';

  public festivos: Festivo[] = [];
  public paises: Pais[] = [];
  public tipos: TipoFestivo[] = [];
  public festivoEscogido: Festivo | undefined;
  public indiceFestivoEscogido: number = -1;

  public columnas = [
    { name: 'Nombre', prop: 'nombre' },
    { name: 'Día', prop: 'dia' },
    { name: 'Mes', prop: 'mes' },
    { name: 'Días Pascua', prop: 'diasPascua' },
    { name: 'País', prop: 'pais.nombre' },
    { name: 'Tipo', prop: 'tipo.tipo' },
  ];
  public modoColumna = ColumnMode;

  constructor(
    private festivoServicio: FestivoServicio,
    private paisServicio: PaisServicio,
    private tipoFestivoServicio: TipoFestivoServicio,
    private dialogoServicio: MatDialog,
  ) {}

  ngOnInit() {
    this.listar();
    this.listarPaises();
    this.listarTipos();
  }

  public escoger(event: any) {
    if (event.type == 'click') {
      this.festivoEscogido = event.row;
      this.indiceFestivoEscogido = this.festivos.findIndex(
        (festivo) => festivo == this.festivoEscogido,
      );
    }
  }

  public listar() {
    this.festivoServicio.listar().subscribe({
      next: (respuesta) => {
        this.festivos = respuesta.sort((a, b) => a.nombre.localeCompare(b.nombre));
      },
      error: (error) => {
        window.alert(error.message);
      },
    });
  }

  public listarPaises() {
    this.paisServicio.listar().subscribe({
      next: (response) => {
        this.paises = response.sort((a, b) => a.nombre.localeCompare(b.nombre));
      },
      error: (error) => {
        window.alert(error.message);
      },
    });
  }

  public listarTipos() {
    this.tipoFestivoServicio.listar().subscribe({
      next: (response) => {
        this.tipos = response.sort((a, b) => a.tipo.localeCompare(b.tipo));
      },
      error: (error) => {
        window.alert(error.message);
      },
    });
  }

  public buscar() {
    if (this.textoBusqueda.length == 0) {
      this.listar();
    } else {
      this.festivoServicio.buscar(this.textoBusqueda).subscribe({
        next: (response) => {
          this.festivos = response;
        },
        error: (error) => {
          window.alert(error.message);
        },
      });
    }
  }

  public agregar() {
    const dialogoAgregar = this.dialogoServicio.open(FestivoEditarComponente, {
      width: '500px',
      height: '460px',
      data: {
        encabezado: 'Agregando Festivo',
        paises: this.paises,
        tipos: this.tipos,
        festivo: {
          id: 0,
          nombre: '',
          dia: 1,
          mes: 1,
          diasPascua: 0,
          pais: { id: 0, nombre: '' },
          tipo: { id: 0, tipo: '' },
        },
      },
      disableClose: true,
    });
    dialogoAgregar.afterClosed().subscribe({
      next: (datos) => {
        if (datos) {
          this.festivoServicio.agregar(datos.festivo).subscribe({
            next: (respuesta) => {
              this.textoBusqueda = respuesta.nombre;
              this.buscar();
            },
            error: (error) => {
              window.alert(error.message);
            },
          });
        }
      },
    });
  }

  public modificar() {
    if (this.festivoEscogido) {
      const dialogoModificar = this.dialogoServicio.open(FestivoEditarComponente, {
        width: '500px',
        height: '460px',
        data: {
          encabezado: `Editando el festivo [${this.festivoEscogido.nombre}]`,
          festivo: { ...this.festivoEscogido },
          paises: this.paises,
          tipos: this.tipos,
        },
        disableClose: true,
      });
      dialogoModificar.afterClosed().subscribe({
        next: (datos) => {
          if (datos) {
            this.festivoServicio.modificar(datos.festivo).subscribe({
              next: (respuesta) => {
                this.festivos[this.indiceFestivoEscogido] = respuesta;
              },
              error: (error) => {
                window.alert(error.message);
              },
            });
          }
        },
      });
    } else {
      window.alert('Debe escoger un Festivo');
    }
  }

  public verificarEliminar() {
    if (this.festivoEscogido) {
      const dialogoEliminar = this.dialogoServicio.open(DecidirComponente, {
        width: '400px',
        height: '200px',
        data: {
          encabezado: `¿Está seguro de eliminar el festivo [${this.festivoEscogido.nombre}]?`,
          id: this.festivoEscogido.id,
        },
        disableClose: true,
      });
      dialogoEliminar.afterClosed().subscribe({
        next: (datos) => {
          if (datos) {
            this.festivoServicio.eliminar(datos.id).subscribe({
              next: () => {
                this.listar();
              },
              error: (error) => {
                window.alert(error.message);
              },
            });
          }
        },
      });
    } else {
      window.alert('Debe escoger un Festivo');
    }
  }
}

