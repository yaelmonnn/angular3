import { Component, Inject } from '@angular/core';
import { APP_CONFIG, AppConfig } from '../../app.config';
import { ApiService } from '../../services/api.service';
import { Observable } from 'rxjs';
import { Item } from '../../models/item.model';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-protected',
  template: `
    <h2>Zona Protegida</h2>
    <button (click)="load()">Cargar items desde API</button>
    <ul>
      <li *ngFor="let it of items$ | async">
        {{ it.title }} - {{ it.description }}
      </li>
    </ul>

    <hr />
    <h3>Agregar item (lo guarda en API y en Dexie y dispatch a Redux)</h3>
    <input #t placeholder="titulo" />
    <input #d placeholder="desc" />
    <button (click)="add(t.value, d.value)">Agregar</button>
  `
})
export class ProtectedComponent {
  items$!: Observable<Item[]>;
  constructor(
    @Inject(APP_CONFIG) public config: AppConfig,
    private api: ApiService
  ) {}

  load() {
    this.items$ = this.api.getItems();
  }

  add(title: string, desc: string) {
    const item: Item = {
      id: uuidv4(),
      title,
      description: desc,
      votesUp: 0,
      votesDown: 0
    };
    this.api.addItemToApi(item).subscribe({
      next: () => {
        console.log('Agregado en API, también dispatch y guardado en Dexie vía ApiService');
      },
      error: (err) => console.error('Error agregando:', err)
    });
  }
}
