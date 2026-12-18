import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-user-item',
  styleUrl: './user-item.css',
  templateUrl: './user-item.html',
})
export class UserItem {
  name: string;          // la proprietà name, di tipo string
  constructor() {
    this.name = 'felipe'; // la imposta nel costruttore
  }
}
