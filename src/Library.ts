import { Book } from "./Book";
import { ILibrary } from "./ILibrary";

export class Library implements ILibrary {
  private books: Book[] = [];

  addBook(book: Book): void {
    this.books.push(book);
  }

  removeBook(id: string): boolean {
    const index = this.books.findIndex(b => b.id === id);
    if (index === -1) {
      return false;
    }
    this.books.splice(index, 1);
    return true;
  }

  findBookById(id: string): Book | undefined {
    return this.books.find(b => b.id === id);
  }

  listAllBooks(): Book[] {
    return this.books;
  }
}