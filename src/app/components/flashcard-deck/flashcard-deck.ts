//I think this is the real father, why we use here viewchild?

import { Component, ViewChild } from '@angular/core';
import { Flashcard } from '../../models/flashcard.interface';
import { FlashcardComponent } from '../flashcard/flashcard';


@Component({
  imports: [FlashcardComponent],
  selector: 'app-flashcard-deck',
  styleUrl: './flashcard-deck.css',
  templateUrl: './flashcard-deck.html',
})
export class FlashcardDeck {
  @ViewChild (FlashcardComponent) flashCardComp!: FlashcardComponent;

  cards: Flashcard[] = [
    {id: 1,
      category: 'JavaScript',
      question: 'What is the difference between let and const?',
      answer: 'let allows variable reassigment, while const creates a read-only reference that cannot be reassigned.'
    },
    {id: 2,
      category: 'JavaScript',
      question: 'What does the === operator do?',
      answer: 'It checks strict equality, comparing both value and data type without type coercion.'
    },
    {id: 3,
      category: 'Angular',
      question: 'What is the purpose of the @Input() decorator?',
      answer: 'It allows a parent component to pass data down into a child component.'
    },
    {id: 4,
      category: 'Angular',
      question: 'What is the difference between *ngIf and @if?',
      answer: '@if is the modern built-in control flow syntax in Angular, offering better performance and cleaner syntax without needing CommonModule.'
    },
    {id: 5,
      category: 'TypeScript',
      question: 'What is an interface in TypeScript?',
      answer: 'A structure that defines the contract (properties and types) that an object must follow.'
    } 
  ];

  currentIndex : number = 0;

  //Functions
  get currentCard(): Flashcard {
    return this.cards[this.currentIndex];
  }

  get progressPercentage(): number {
    return Math.round(((this.currentIndex + 1) / this.cards.length) * 100);
  }

  nextCard(): void {
    if(this.currentIndex < this.cards.length - 1) {
      this.currentIndex++;
    if(this.flashCardComp){
      this.flashCardComp.isFlipped = false;
    }
    }
  }

  previousCard(): void {
    if(this.currentIndex > 0){
      this.currentIndex--;
      if(this.flashCardComp) {
        this.flashCardComp.isFlipped = false;
      }
    }
  }
  
}
