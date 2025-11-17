// src/app/services/dexie.service.ts
import { Injectable } from '@angular/core';
import Dexie from 'dexie';
import { Item } from '../models/item.model';

@Injectable({
  providedIn: 'root'
})
export class DexieService extends Dexie {
  items!: Dexie.Table<Item, string>;

  constructor() {
    super('HojaldrasDB');
    this.version(1).stores({
      items: 'id, title, description'
    });
    this.items = this.table('items');
  }

  async addItem(item: Item) {
    await this.items.put(item);
  }

  async getAllItems(): Promise<Item[]> {
    return await this.items.toArray();
  }

  async clear() {
    await this.items.clear();
  }
}
