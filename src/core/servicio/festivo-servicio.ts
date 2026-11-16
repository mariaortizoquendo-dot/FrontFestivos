import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Festivo } from '../../shared/entidades/Festivo';

@Injectable({
  providedIn: 'root',
})
export class FestivoServicio {
  private url: string;

  constructor(private http: HttpClient) {
    this.url = `${environment.urlBase}api/festivos`;
  }

  public listar(): Observable<Festivo[]> {
    return this.http.get<Festivo[]>(this.url);
  }

  public obtener(id: number): Observable<Festivo> {
    return this.http.get<Festivo>(`${this.url}/${id}`);
  }

  public buscar(nombre: string): Observable<Festivo[]> {
    return this.http.get<Festivo[]>(`${this.url}/buscar/${nombre}`);
  }

  public listarPorTipo(idTipo: number): Observable<Festivo[]> {
    return this.http.get<Festivo[]>(`${this.url}/tipo/${idTipo}`);
  }

  public listarPorPais(idPais: number): Observable<Festivo[]> {
    return this.http.get<Festivo[]>(`${this.url}/pais/${idPais}`);
  }

  public agregar(festivo: Festivo): Observable<Festivo> {
    return this.http.post<Festivo>(this.url, festivo);
  }

  public modificar(festivo: Festivo): Observable<Festivo> {
    return this.http.put<Festivo>(this.url, festivo);
  }

  public eliminar(id: number): Observable<boolean> {
    return this.http.delete<boolean>(`${this.url}/${id}`);
  }
}
