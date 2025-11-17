import { createAction, props } from '@ngrx/store';
import { Item } from '../../models/item.model';

export const addItem = createAction('[Items] Add Item', props<{ item: Item }>());
export const removeItem = createAction('[Items] Remove Item', props<{ id: string }>());
export const setItems = createAction('[Items] Set Items', props<{ items: Item[] }>());
