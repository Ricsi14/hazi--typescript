import { Library } from "./Library";
import { Book } from "./Book";
// felhaszanlok letrehozasa
export class User {
  constructor(
    public userId: string,
    public name: string,
    public email: string
  ) {}

  borrowBook(library: Library, bookId: string): Book | undefined {
    const book = library.findBookById(bookId);
    if (!book) {
      console.log(`Nincs ilyen könyv azonosítóval: ${bookId}`);
      return undefined;
    }
    const siker = library.removeBook(bookId);
    if (siker) {
      console.log(`${this.name} kikölcsönözte: ${book.title}`);
      return book;
    }
    return undefined;
  }
}