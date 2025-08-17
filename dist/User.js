"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
// felhaszanlok letrehozasa
class User {
    constructor(userId, name, email) {
        this.userId = userId;
        this.name = name;
        this.email = email;
    }
    borrowBook(library, bookId) {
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
exports.User = User;
