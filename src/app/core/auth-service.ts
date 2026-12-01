
import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

const API_URL = 'https://dummyjson.com';

export interface RespostaLogin {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  accessToken: string;
  refreshToken: string;
}

export interface Perfil {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);

  entrar(usuario: string, senha: string): Observable<RespostaLogin> {
    return this.http.post<RespostaLogin>(
      `${API_URL}/auth/login`,
      {
        username: usuario,
        password: senha
      }
    ).pipe(
      tap(resposta => {
        if (isPlatformBrowser(this.platformId)) {
          localStorage.setItem('token', resposta.accessToken);
        }
      })
    );
  }

  token(): string | null {
    if (!isPlatformBrowser(this.platformId)) {
      return null;
    }

    return localStorage.getItem('token');
  }

  perfil(): Observable<Perfil> {
    return this.http.get<Perfil>(`${API_URL}/auth/me`);
  }

  sair(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('token');
    }
  }
}
