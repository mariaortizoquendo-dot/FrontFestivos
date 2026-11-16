import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Pais } from '../../shared/entidades/Pais';

@Injectable({
  providedIn: 'root',
})
export class PaisServicio {
  private url: string;

  constructor(private http: HttpClient) {
    this.url = `${environment.urlBase}api/paises`;
  }

  public listar(): Observable<Pais[]> {
    return this.http.get<Pais[]>(this.url);
  }

  public obtener(id: number): Observable<Pais> {
    return this.http.get<Pais>(`${this.url}/${id}`);
  }

  public buscar(nombre: string): Observable<Pais[]> {
    return this.http.get<Pais[]>(`${this.url}/buscar/${nombre}`);
  }

  public agregar(pais: Pais): Observable<Pais> {
    return this.http.post<Pais>(this.url, pais);
  }

  public modificar(pais: Pais): Observable<Pais> {
    return this.http.put<Pais>(this.url, pais);
  }

  public eliminar(id: number): Observable<boolean> {
    return this.http.delete<boolean>(`${this.url}/${id}`);
  }
}

