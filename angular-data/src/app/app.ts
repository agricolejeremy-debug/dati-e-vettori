import { UserItem } from './user-item/user-item';
import { HelloWorld } from './hello-world/hello-world';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
 imports: [RouterOutlet, UserItem, HelloWorld],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular-data');
}
