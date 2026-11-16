import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { FestivoDto } from '../../shared/entidades/FestivoDto';

@Injectable({
  providedIn: 'root',
})
export class CalendarioServicio {
  private url: string;

  constructor(private http: HttpClient) {
    this.url = `${environment.urlBase}api/calendario`;
  }

  public verificar(idPais: number, anio: number, mes: number, dia: number): Observable<boolean> {
    return this.http.get<boolean>(`${this.url}/verificar/${idPais}/${anio}/${mes}/${dia}`);
  }

  public listarFestivos(idPais: number, anio: number): Observable<FestivoDto[]> {
    return this.http.get<FestivoDto[]>(`${this.url}/festivos/${idPais}/${anio}`);
  }
}
