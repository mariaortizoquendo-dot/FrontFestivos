import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { ReferenciasMaterialModule } from '../../../shared/modulos/referencias-material.module';
import { Pais } from '../../../shared/entidades/Pais';

export interface DatosEdicionPais {
  encabezado: string;
  pais: Pais;
}

@Component({
  selector: 'app-pais-editar-componente',
  imports: [ReferenciasMaterialModule, FormsModule],
  templateUrl: './pais-editar-componente.html',
  styleUrl: './pais-editar-componente.css',
})
export class PaisEditarComponente {
  constructor(
    @Inject(MAT_DIALOG_DATA) public datos: DatosEdicionPais,
    private dialogRef: MatDialogRef<PaisEditarComponente>,
  ) {}

  public guardar() {
    this.dialogRef.close(this.datos);
  }

  public cerrar() {
    this.dialogRef.close();
  }
}
