
import {
  HttpInterceptorFn,
  HttpErrorResponse
} from '@angular/common/http';

import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from './auth-service';

export const erroInterceptor: HttpInterceptorFn = (req, next) => {

  const auth = inject(AuthService);

  return next(req).pipe(

    catchError((erro: HttpErrorResponse) => {

      if (erro.status === 401) {

        // Token inválido ou expirado
        auth.sair();

        console.error('Sessão expirada ou não autorizada.');
      }

      return throwError(() => erro);

    })

  );
};
