import { Book } from "./Book";

export interface ILibrary {
    addBook (book: Book): void;
    removeBook ( id: string):boolean;
    findBookById(id: string): Book | undefined;
    listAllBooks(): Book[];
}