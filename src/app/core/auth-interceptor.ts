
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './auth-service';

const API_URL = 'https://dummyjson.com';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const auth = inject(AuthService);

  // Recupera o token
  const token = auth.token();

  // Verifica se a requisição pertence à nossa API
  const ehNossaApi = req.url.startsWith(API_URL);

  // Login não precisa enviar token
  const ehLogin = req.url.includes('/auth/login');

  if (!token || !ehNossaApi || ehLogin) {
    return next(req);
  }

  // Cria uma cópia da requisição com o token
  const comToken = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });

  return next(comToken);
};
