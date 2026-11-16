import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ColumnMode, NgxDatatableModule } from '@swimlane/ngx-datatable';
import { Pais } from '../../../shared/entidades/Pais';
import { FestivoDto } from '../../../shared/entidades/FestivoDto';
import { PaisServicio } from '../../../core/servicio/pais-servicio';
import { CalendarioServicio } from '../../../core/servicio/calendario-servicio';
import { ReferenciasMaterialModule } from '../../../shared/modulos/referencias-material.module';

@Component({
  selector: 'app-calendario-componente',
  imports: [ReferenciasMaterialModule, FormsModule, NgxDatatableModule],
  templateUrl: './calendario-componente.html',
  styleUrl: './calendario-componente.css',
})
export class CalendarioComponente {
  public paises: Pais[] = [];
  public idPaisSeleccionado: number = 0;
  public anio: number = new Date().getFullYear();
  public fechaVerificar: Date | null = null;

  public festivos: FestivoDto[] = [];
  public columnas = [
    { name: 'Festivo', prop: 'festivo' },
    { name: 'Fecha', prop: 'fecha' },
  ];
  public modoColumna = ColumnMode;

  constructor(
    private paisServicio: PaisServicio,
    private calendarioServicio: CalendarioServicio,
  ) {}

  ngOnInit() {
    this.listarPaises();
  }

  public listarPaises() {
    this.paisServicio.listar().subscribe({
      next: (respuesta) => {
        this.paises = respuesta.sort((a, b) => a.nombre.localeCompare(b.nombre));
        if (this.paises.length > 0) {
          this.idPaisSeleccionado = this.paises[0].id;
        }
      },
      error: (error) => {
        window.alert(error.message);
      },
    });
  }

  public listarFestivos() {
    if (!this.idPaisSeleccionado || !this.anio) {
      window.alert('Debe seleccionar un país e ingresar un año');
      return;
    }

    this.calendarioServicio.listarFestivos(this.idPaisSeleccionado, this.anio).subscribe({
      next: (respuesta) => {
        this.festivos = respuesta;
      },
      error: (error) => {
        window.alert(error.message);
      },
    });
  }

  public verificarFecha() {
    if (!this.idPaisSeleccionado || !this.fechaVerificar) {
      window.alert('Debe seleccionar un país y una fecha');
      return;
    }

    const anio = this.fechaVerificar.getFullYear();
    const mes = this.fechaVerificar.getMonth() + 1;
    const dia = this.fechaVerificar.getDate();

    this.calendarioServicio.verificar(this.idPaisSeleccionado, anio, mes, dia).subscribe({
      next: (esFestivo) => {
        if (esFestivo) {
          window.alert(`La fecha ${dia}/${mes}/${anio} ES FESTIVO`);
        } else {
          window.alert(`La fecha ${dia}/${mes}/${anio} NO es festivo`);
        }
      },
      error: (error) => {
        window.alert(error.message);
      },
    });
  }
}
