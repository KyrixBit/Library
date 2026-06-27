const myLibrary = [];

function Book(title, author, pages, isRead) {
    this.id = crypto.randomUUID()
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.isRead = isRead;
}

function addBookToLibrary(title, author, pages, isRead) {
    const newBook = new Book (title, author, pages, isRead);
    myLibrary.push(newBook);
}

addBookToLibrary("Dom Casmurro", "Machado de Assis", 256, true);
addBookToLibrary("A Minha Filosofia e Porque Não Deveria Ser a Sua", "Jack Darkfell", 228, false)
addBookToLibrary("Origem das Espécies", "Charles Darwin", 502, true )
addBookToLibrary("1984", "George Orwell", 416, false)

function displaybooks() {
    const library = document.querySelector("#library");
    library.innerHTML = "";

    myLibrary.forEach((book) => {
        const card = document.createElement("div");
        card.classList.add("book-card");
        card.dataset.id = book.id;

        card.innerHTML = `
        <h3>${book.title}</h3>
        <p>${book.author}<p>
        <p>${book.pages} páginas </p>
        <p>${book.isRead ? "Lido" : "Não lido"}</p>
        <button class="remove-btn" data-id="${book.id}">Remover</button>
        <button class="toggle-read-btn" data-id="${book.id}">Marcar como Lido/Não Lido</button>
        `;

        library.appendChild(card);

    });
}

displaybooks();

const dialog = document.querySelector("#book-dialog");
const newBookBtn = document.querySelector("#new-book-btn");
const cancelBtn = document.querySelector("#cancel-btn");

newBookBtn.addEventListener("click", () => {
    dialog.showModal();
});

cancelBtn.addEventListener("click", () => {
    dialog.close();
})

const bookForm = document.querySelector("#book-form");

bookForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = document.querySelector("#title").value;
    const author = document.querySelector("#author").value;
    const pages = document.querySelector("#pages").value;
    const isRead = document.querySelector("#isRead").checked;

    addBookToLibrary(title, author, pages, isRead);
    displaybooks();

    bookForm.reset();
    dialog.close();
});

Book.prototype.toggleRead = function() {
  this.isRead = !this.isRead;
};

const library = document.querySelector("#library");

library.addEventListener("click", (event) => {
  const id = event.target.dataset.id;
  if (!id) return;

  if (event.target.classList.contains("remove-btn")) {
    const index = myLibrary.findIndex((book) => book.id === id);
    myLibrary.splice(index, 1);
    displaybooks();
  }

  if (event.target.classList.contains("toggle-read-btn")) {
    const book = myLibrary.find((book) => book.id === id);
    book.toggleRead();
    displaybooks();
  }
});