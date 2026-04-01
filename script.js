const myLibrary = [];

function Book(title, author, pages, read){
    this.title=title;
    this.author=author;
    this.pages=pages;
    this.read=read;
    this.id = crypto.randomUUID();
}

Book.prototype.toggleRead = function(){
    this.read = !this.read;

}

function addBookToLibrary(title, author,pages, read){
    //take params create a book then store it in array 
    this.book = new Book(title, author, pages, read);
    myLibrary.push(this.book);
    return this.book;
}
const library = document.querySelector(".library")
function displayAllBooks(){
    //loops through array and displays each book on the page
    
    for (const book of myLibrary){
        const bookContainer = document.createElement("div");
        bookContainer.classList.add("bookContainer");
        bookContainer.dataset.id = book.id;
        const title = document.createElement("h1");
        title.classList.add("title");
        bookContainer.classList.add("bookContainer")
        title.textContent = book.title;
        const author = document.createElement("p");
        author.textContent = book.author;
        author.classList.add("author");
        const pages = document.createElement("p");
        pages.classList.add("pages");
        pages.textContent = book.pages + " pages";
        const read = document.createElement("p");
        const BtnRead = document.createElement("button");
        BtnRead.classList.add("BtnRead");
        read.classList.add("read");
        if (book.read) {
            read.textContent = "read";
            BtnRead.textContent = "mark unread";
        } else {
            read.textContent = "not read";
            BtnRead.textContent = "mark read";
        }
        BtnRead.addEventListener("click", () => {
            book.toggleRead();
            // update UI
            if (book.read) {
                read.textContent = "read";
                BtnRead.textContent = "mark unread";
            } else {
                read.textContent = "not read";
            BtnRead.textContent = "mark read";
            }
        });

        const BtnDelete = document.createElement("button");
        BtnDelete.textContent = "delete";
        BtnDelete.classList.add("BtnDelete");
        BtnDelete.addEventListener("click", () => {
            const index = myLibrary.findIndex(b => b.id === book.id);
            if (index !== -1){
                myLibrary.splice(index, 1);
            }
        bookContainer.remove();
        });
        
        library.appendChild(bookContainer);
        bookContainer.appendChild(title);
        bookContainer.appendChild(author);
        bookContainer.appendChild(pages);
        bookContainer.appendChild(read);
        bookContainer.appendChild(BtnRead);
        bookContainer.appendChild(BtnDelete);
        
        
    }
}

function displayNewBook(book){
    const bookContainer = document.createElement("div");
    bookContainer.classList.add("bookContainer");
    bookContainer.dataset.id = book.id;
    const title = document.createElement("h1");
    title.classList.add("title");
    title.textContent = book.title;
    const author = document.createElement("p");
    author.textContent = book.author;
    author.classList.add("author");
    const pages = document.createElement("p");
    pages.classList.add("pages");
    pages.textContent = book.pages + " pages";
    const read = document.createElement("p");
    read.classList.add("read");
    const BtnRead = document.createElement("button");
    if (book.read) {
        read.textContent = "read";
        BtnRead.textContent = "mark unread";
    } else {
        read.textContent = "not read";
        BtnRead.textContent = "mark read";
    }
    BtnRead.classList.add("BtnRead");
        BtnRead.addEventListener("click", () => {
        book.toggleRead();
        // update UI
        if (book.read) {
            read.textContent = "read";
            BtnRead.textContent = "mark unread";
        } else {
            read.textContent = "not read";
        BtnRead.textContent = "mark read";
        }
    });

    const BtnDelete = document.createElement("button");
    BtnDelete.textContent = "delete";
    BtnDelete.classList.add("BtnDelete");
    BtnDelete.addEventListener("click", () => {
        const index = myLibrary.findIndex(b => b.id === book.id);
        if (index !== -1){
            myLibrary.splice(index, 1);
        }
        bookContainer.remove();
    });

    library.appendChild(bookContainer);
    bookContainer.appendChild(title);
    bookContainer.appendChild(author);
    bookContainer.appendChild(pages);
    bookContainer.appendChild(read);
    bookContainer.appendChild(BtnRead);
    bookContainer.appendChild(BtnDelete);
}
const btn = document.querySelector("#add-btn");
const dialog = document.querySelector("dialog");



dialog.addEventListener('close', newUserBook);

function newUserBook(){
    const newBookTitle = document.getElementById("newTitle");
    const newBookAuthor = document.getElementById("newAuthor");
    const newBookPages = document.getElementById("newPages");
    const newBookRead = document.getElementById("newRead");
    this.book=addBookToLibrary(newBookTitle.value, newBookAuthor.value, newBookPages.value, newBookRead.checked);
    displayNewBook(this.book);
}



const one = addBookToLibrary("Pride and Prejudice", "Jane Austen", 384, false );
const two = addBookToLibrary("Crime and Punishment", "Fyodor Dostoevsky", 608, true );
const three = addBookToLibrary("Moby Dick", "Herman Melville", 707, true );
const four=addBookToLibrary("The Great Gatsby", "F. Scott Fitzgerald", 177, false );

displayAllBooks();

