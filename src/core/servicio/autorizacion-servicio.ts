import { Injectable } from '@angular/core';

export const TOKEN_CLAVE = 'token';

@Injectable({
  providedIn: 'root',
})
export class AutorizacionServicio {
  guardarToken(token: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(TOKEN_CLAVE, token);
    }
  }

  obtenerToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(TOKEN_CLAVE);
    }
    return null;
  }

  eliminarToken(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(TOKEN_CLAVE);
    }
  }

  estaAutenticado(): boolean {
    return this.obtenerToken() !== null;
  }

  cerrarSesion(): void {
    this.eliminarToken();
  }
}
