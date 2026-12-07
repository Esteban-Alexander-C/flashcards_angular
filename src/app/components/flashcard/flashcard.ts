//I think we imported Input because we are gonna use it but why?
//This .ts its the father? (I said this for the import)
import { Component,Input } from '@angular/core';
import { Flashcard } from '../../models/flashcard.interface';

@Component({
  imports: [],
  selector: 'app-flashcard',
  styleUrl: './flashcard.css',
  templateUrl: './flashcard.html',
  //What standalone stands for? Why we use it?
  standalone: true,
})
export class FlashcardComponent {
  //Recieves the card from the "Father Component"
  @Input() card!: Flashcard;

  //Variable that controls how we see the question (false) or answer (true)
  isFlipped: boolean = false;

  //Void because it doesnt return anything?
  toggleFlip(): void {
    this.isFlipped = !this.isFlipped;
  }
}
