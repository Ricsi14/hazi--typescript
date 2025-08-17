import { Book } from "./Book";
import { Library } from "./Library";
import { User } from "./User";

const library = new Library();

library.addBook(new Book("1","egri csilagok","gardonyi geza",2500));
library.addBook(new Book("2","palutcai fiuk","molnar ferenf", 2000));

console.log("konyvek listazasa  konyvtarban ");
console.log(library.listAllBooks());

const user = new User ("u1", "Ricsi", "ricsi@gmail.com");

const borrowed = user.borrowBook(library,"1");
console.log("kolcsonzott konyv:", borrowed);

console.log(("kolcsonzes utan konyvek a konyvtarban: "));
console.log(library.listAllBooks());



