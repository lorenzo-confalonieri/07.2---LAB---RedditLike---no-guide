import { Component, Input } from '@angular/core';
import { Game } from '../models/game.model';

@Component({
  selector: 'app-game-detail',
  standalone: true,
  template: `
    <div class="detail-box">
      <h3>Dettagli di: {{ game.titolo }}</h3>
      <p><strong>Piattaforma:</strong> {{ game.piattaforma }}</p>
      <p><strong>Anno:</strong> {{ game.anno }}</p>
      <p><strong>Voto:</strong> {{ "⭐".repeat(game.voto) }}</p>
    </div>
  `,
  styles: `
    .detail-box {
      margin-top: 20px;
      padding: 15px;
      border: 2px dashed #333;
      background-color: #f0f0f0;
      border-radius: 10px;
    }
  `
})
export class GameDetailComponent {
  @Input() game!: Game; // Riceve il gioco dal componente padre
}