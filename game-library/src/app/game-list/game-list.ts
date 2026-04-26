import { Component } from '@angular/core';
import { Game } from '../models/game.model';
import { GameDetailComponent } from '../game-detail/game-detail'; // O game-detail.component se si chiama così

@Component({
  selector: 'app-game-list',
  standalone: true,
  imports: [GameDetailComponent],
  templateUrl: './game-list.html',
  styleUrls: ['./game-list.css']
})
export class GameListComponent {
  myGames: Game[] = [
    { titolo: 'Elden Ring', piattaforma: 'PC', anno: 2022, genere: 'Souls-like', voto: 5, completato: true },
    { titolo: 'FIFA 24', piattaforma: 'PS5', anno: 2023, genere: 'Sport', voto: 3, completato: false },
    { titolo: 'Zelda TOTK', piattaforma: 'Switch', anno: 2023, genere: 'Adventure', voto: 5, completato: true },
    { titolo: 'The Last of Us Part I', piattaforma: 'PS5', anno: 2022, genere: 'Action-Adventure', voto: 5, completato: true },
    { titolo: 'Hollow Knight', piattaforma: 'PC', anno: 2017, genere: 'Metroidvania', voto: 5, completato: false },
    { titolo: 'Super Mario Odyssey', piattaforma: 'Switch', anno: 2017, genere: 'Platform', voto: 5, completato: true },
    { titolo: 'Cyberpunk 2077', piattaforma: 'PC', anno: 2020, genere: 'Action RPG', voto: 4, completato: true },
    { titolo: 'Stardew Valley', piattaforma: 'PC', anno: 2016, genere: 'Simulazione', voto: 4, completato: false },
    { titolo: 'God of War Ragnarök', piattaforma: 'PS5', anno: 2022, genere: 'Action', voto: 5, completato: false },
    { titolo: 'Minecraft', piattaforma: 'Multi', anno: 2011, genere: 'Sandbox', voto: 5, completato: true },
    { titolo: 'Hades', piattaforma: 'PC', anno: 2020, genere: 'Roguelike', voto: 5, completato: true },
    { titolo: 'Red Dead Redemption 2', piattaforma: 'PS4', anno: 2018, genere: 'Open World', voto: 5, completato: false }
  ];

  selectedGame?: Game;

  select(item: Game) {
    this.selectedGame = item;
  }
}