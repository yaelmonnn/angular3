import { createReducer, on } from '@ngrx/store';
import { addItem, removeItem, setItems } from '../actions/items.actions';
import { Item } from '../../models/item.model';

export const itemsFeatureKey = 'items';

export interface ItemsState {
  collection: Item[];
}

export const initialState: ItemsState = {
  collection: []
};

export const itemsReducer = createReducer(
  initialState,
  on(setItems, (state, { items }) => ({ ...state, collection: [...items] })),
  on(addItem, (state, { item }) => ({ ...state, collection: [...state.collection, item] })),
  on(removeItem, (state, { id }) => ({ ...state, collection: state.collection.filter(i => i.id !== id) }))
);
