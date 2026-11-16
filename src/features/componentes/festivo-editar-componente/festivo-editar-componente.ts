import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { ReferenciasMaterialModule } from '../../../shared/modulos/referencias-material.module';
import { Festivo } from '../../../shared/entidades/Festivo';
import { Pais } from '../../../shared/entidades/Pais';
import { TipoFestivo } from '../../../shared/entidades/TipoFestivo';

export interface DatosEdicionFestivo {
  encabezado: string;
  festivo: Festivo;
  paises: Pais[];
  tipos: TipoFestivo[];
}

@Component({
  selector: 'app-festivo-editar-componente',
  imports: [ReferenciasMaterialModule, FormsModule],
  templateUrl: './festivo-editar-componente.html',
  styleUrl: './festivo-editar-componente.css',
})
export class FestivoEditarComponente {
  constructor(
    @Inject(MAT_DIALOG_DATA) public datos: DatosEdicionFestivo,
    private dialogRef: MatDialogRef<FestivoEditarComponente>,
  ) {}

  public compararObjetos(o1: any, o2: any): boolean {
    return o1 && o2 ? o1.id === o2.id : o1 === o2;
  }

  public guardar() {
    this.dialogRef.close(this.datos);
  }

  public cerrar() {
    this.dialogRef.close();
  }
}
