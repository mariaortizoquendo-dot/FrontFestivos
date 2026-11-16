import { Pais } from './Pais';
import { TipoFestivo } from './TipoFestivo';

export interface Festivo {
  id: number;
  nombre: string;
  dia: number;
  mes: number;
  diasPascua: number;
  pais: Pais;
  tipo: TipoFestivo;
}
