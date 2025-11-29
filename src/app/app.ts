import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AnimalForm } from './animal-form/animal-form';
import { ItemList } from './item-list/item-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AnimalForm, ItemList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // protected readonly title = signal('animal-app');

  // VARIABLES
  items = [
    {name:'iPhone17 Pro Max', id:1, price:1500},
    {name:'MacBook', id:2, price:1500},
    {name:'AirPods', id:3, price:350}
  ];
  selectedItem:any;

  // METHODS
  onItemReceive(item:any) {
    console.info('Item received by app.ts');
    this.selectedItem = item;
  }
}
