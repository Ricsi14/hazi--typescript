"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Library = void 0;
class Library {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    removeBook(id) {
        const index = this.books.findIndex(b => b.id === id);
        if (index === -1) {
            return false;
        }
        this.books.splice(index, 1);
        return true;
    }
    findBookById(id) {
        return this.books.find(b => b.id === id);
    }
    listAllBooks() {
        return this.books;
    }
}
exports.Library = Library;
