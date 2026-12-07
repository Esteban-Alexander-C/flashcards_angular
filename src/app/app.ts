import { Component, signal } from '@angular/core';
import { FlashcardDeck } from './components/flashcard-deck/flashcard-deck';
@Component({
  imports: [FlashcardDeck],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  standalone: true
})
export class App {
  protected readonly title = signal('flashcards_angular');
}
