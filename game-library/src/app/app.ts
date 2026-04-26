import { Component } from '@angular/core';
import { GameListComponent } from './game-list/game-list';// Importiamo la lista

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [GameListComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'game-library';
}