import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // simular estado de login
  private logged$ = new BehaviorSubject<boolean>(false);

  isLogged(): Observable<boolean> {
    return this.logged$.asObservable();
  }

  // métodos de login/logout simples
  login() {
    this.logged$.next(true);
  }
  logout() {
    this.logged$.next(false);
  }

  // sync helper (para Guard)
  isLoggedSync(): boolean {
    return this.logged$.value;
  }
}
