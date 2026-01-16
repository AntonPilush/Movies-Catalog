import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({ providedIn: 'root' })
export class MovieService {
  constructor(private http: HttpClient, private snackBar: MatSnackBar) {}
  getMovies(): Observable<any> {
    return this.http.get('http://localhost:3000/movies').pipe(
      catchError((error) => {
        this.snackBar.open('Ошибка сервиса, попробуйте позже');
        throw error;
      })
    );
  }
}
