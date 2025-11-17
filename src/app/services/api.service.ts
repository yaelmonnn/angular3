import { Injectable, Inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { APP_CONFIG, AppConfig } from '../app.config';
import { Observable, tap } from 'rxjs';
import { Item } from '../models/item.model';
import { Store } from '@ngrx/store';
import { addItem } from '../store/actions/items.actions';
import { DexieService } from './dexie.service';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  constructor(
    private http: HttpClient,
    @Inject(APP_CONFIG) private config: AppConfig,
    private store: Store,
    private dexie: DexieService
  ) {}

  getItems(): Observable<Item[]> {
    return this.http.get<Item[]>(`${this.config.apiUrl}/items`);
  }

  addItemToApi(item: Item): Observable<any> {
    // POST -> cuando responde OK, se hace dispatch y se guarda en Dexie
    return this.http.post<{ success: boolean; item: Item }>(`${this.config.apiUrl}/items`, item)
      .pipe(
        tap(async (resp) => {
          if (resp?.success) {
            // 1) Notificar a Redux
            this.store.dispatch(addItem({ item: resp.item }));
            // 2) Guardar en Dexie de forma asíncrona
            await this.dexie.addItem(resp.item);
          }
        })
      );
  }
}
