import { Routes } from '@angular/router';
import { Inicio } from '../features/componentes/inicio/inicio';
import { CalendarioComponente } from '../features/componentes/calendario-componente/calendario-componente';
import { FestivoComponente } from '../features/componentes/festivo-componente/festivo-componente';
import { PaisComponente } from '../features/componentes/pais-componente/pais-componente';
import { TipoFestivoComponente } from '../features/componentes/tipo-festivo-componente/tipo-festivo-componente';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  { path: 'inicio', component: Inicio },
  { path: 'calendario', component: CalendarioComponente },
  { path: 'festivos', component: FestivoComponente },
  { path: 'paises', component: PaisComponente },
  { path: 'tipos', component: TipoFestivoComponente },
];

