// Problem 2: Composition - Library and Book
// Implement your Book and Library classes below

class Book {
  constructor(title, author, isbn) {
    this.title = title;
    this.author = author;
    this.isbn = isbn;
    this.isAvailable = true;
  }
}

class Library {
  // Private fields
  #books = [];
  #checkedOut = [];

  constructor(name) {
    this.name = name;
  }

  get books() {
    return [...this.#books];
  }

  get checkedOut() {
    return [...this.#checkedOut];
  }

  addBook(book) {
    this.#books.push(book);
  }

  checkoutBook(title) {
    const bookIndex = this.#books.findIndex((book) => book.title === title);
    
    if (bookIndex !== -1) {
      const book = this.#books[bookIndex];
      book.isAvailable = false;
      const deletedBook = this.#books.splice(bookIndex, 1);
      this.#checkedOut.push(deletedBook[0]);
      return true;
    }
    return false;
  }

  returnBook(title) {
    const bookIndex = this.#checkedOut.findIndex((book) => book.title === title);
    
    if (bookIndex !== -1) {
      const book = this.#checkedOut[bookIndex];
      book.isAvailable = true;
      const deletedBook = this.#checkedOut.splice(bookIndex, 1);
      this.#books.push(deletedBook[0]);
      return true;
    }
    return false;
  }
}

module.exports = { Book, Library };
