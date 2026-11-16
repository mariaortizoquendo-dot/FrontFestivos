import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { TipoFestivo } from '../../shared/entidades/TipoFestivo';

@Injectable({
  providedIn: 'root',
})
export class TipoFestivoServicio {
  private url: string;

  constructor(private http: HttpClient) {
    this.url = `${environment.urlBase}api/tipos`;
  }

  public listar(): Observable<TipoFestivo[]> {
    return this.http.get<TipoFestivo[]>(this.url);
  }

  public obtener(id: number): Observable<TipoFestivo> {
    return this.http.get<TipoFestivo>(`${this.url}/${id}`);
  }

  public buscar(tipo: string): Observable<TipoFestivo[]> {
    return this.http.get<TipoFestivo[]>(`${this.url}/buscar/${tipo}`);
  }

  public agregar(tipoFestivo: TipoFestivo): Observable<TipoFestivo> {
    return this.http.post<TipoFestivo>(this.url, tipoFestivo);
  }

  public modificar(tipoFestivo: TipoFestivo): Observable<TipoFestivo> {
    return this.http.put<TipoFestivo>(this.url, tipoFestivo);
  }

  public eliminar(id: number): Observable<boolean> {
    return this.http.delete<boolean>(`${this.url}/${id}`);
  }
}

