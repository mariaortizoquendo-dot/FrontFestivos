import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { ReferenciasMaterialModule } from '../../../shared/modulos/referencias-material.module';
import { TipoFestivo } from '../../../shared/entidades/TipoFestivo';

export interface DatosEdicionTipoFestivo {
  encabezado: string;
  tipoFestivo: TipoFestivo;
}

@Component({
  selector: 'app-tipo-festivo-editar-componente',
  imports: [ReferenciasMaterialModule, FormsModule],
  templateUrl: './tipo-festivo-editar-componente.html',
  styleUrl: './tipo-festivo-editar-componente.css',
})
export class TipoFestivoEditarComponente {
  constructor(
    @Inject(MAT_DIALOG_DATA) public datos: DatosEdicionTipoFestivo,
    private dialogRef: MatDialogRef<TipoFestivoEditarComponente>,
  ) {}

  public guardar() {
    this.dialogRef.close(this.datos);
  }

  public cerrar() {
    this.dialogRef.close();
  }
}
