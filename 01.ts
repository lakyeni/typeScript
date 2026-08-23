class Book {
    id: string;
    title: string;
    author: string;
    price: number;


    constructor(id: string, title: string, author: string, price: number) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.price = price;
    }

}

interface ILibrary {
    addBook(book: Book): void;
    removeBook(bookId: string): void;
    findBookById(bookId: string): Book | undefined;
    listAllBooks(): void;
}

class Library implements ILibrary {
    books: Book[] = [];

    addBook(book: Book): void {
        this.books.push(book);
    }
    removeBook(bookId: string): void {
        this.books = this.books.filter(book => book.id !== bookId);
    }
    findBookById(bookId: string): Book | undefined {
        return this.books.find(book => book.id == bookId);
    }
    listAllBooks(): void {
        this.books.forEach(book => {
            console.log(`ID: ${book.id}, title: $${book.title}, author: ${book.author}, price: ${book.price}`);
        })
    }
}

class User { 
    userId: string;
    name: string;
    email: string;

    constructor(userId: string, name: string, email: string) {
        this.userId = userId;
        this.name = name;
        this.email = email;
    }
    borrowBook(book: Book, library: Library): void {
        library.removeBook(book.id);
        console.log(`${this.name} borrowed the book: ${book.title}`);
    }
}


