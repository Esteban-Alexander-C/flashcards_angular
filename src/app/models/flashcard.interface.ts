//Por que una interfaz? Todo apuntalo en un word sobre el proyecto para interiorizar conceptos
//Why an interface? Why not a class?
export interface Flashcard {
    id: number;
    question: string;
    answer: string;
    category: string;
}