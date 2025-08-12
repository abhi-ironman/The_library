let myLibrary = [];

const body = document.querySelector("body");

function Book(title, author, page, status) {
    this.title = title;
    this.author = author;
    this.page = page;
    this.status = status;
    this.id = crypto.randomUUID();
}

Book.prototype.Toggle = function () {
    this.status = (this.status === "read") ? "not read" : "read";
};

function addBookToLibrary(title, author, page, status) {
    const book = new Book(title, author, page, status);
    myLibrary.push(book);
    renderCard(book);
}

function renderCard(book) {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
        <p>Title:${book.title}</p>d
        <p>Author:${book.author}</p>
        <p>Pages:${book.page}</p>
        <p class="status">Status:${book.status}</p>
        <p><button class="btns" data-id="${book.id}">delete</button></p>
        <p><button class="toggle" data-id="${book.id}">toggle</button></p>
    `;
    body.appendChild(div);
}

addBookToLibrary("my life sucks", "abhi", 20, "not read");
addBookToLibrary("shoedog", "abhi", 10, "read");


// Event Delegation — single listener handles all clicks
body.addEventListener("click", function (e) {
    // Delete button
    if (e.target.classList.contains("btns")) {
        const id = e.target.dataset.id;
        myLibrary = myLibrary.filter(book => book.id !== id);
        e.target.closest(".card").remove();
    }

    // Toggle button
    if (e.target.classList.contains("toggle")) {
        const id = e.target.dataset.id;
        const book = myLibrary.find(b => b.id === id);
        if (book) {
            book.Toggle();
            const card = e.target.closest(".card");
            card.querySelector(".status").textContent = `Status:${book.status}`;
        }
    }
});

const dialog = document.querySelector("#mydialog");
const btn1 = document.querySelector(".create");
const btn2 = document.querySelector(".submit");

btn1.addEventListener("click", () => dialog.showModal());

btn2.addEventListener("click", function (e) {
    e.preventDefault();
    const title = document.querySelector("#title").value;
    const author = document.querySelector("#author").value;
    const page = document.querySelector("#page").value;
    const status = document.querySelector("#status").value;
    addBookToLibrary(title, author, page, status);
    dialog.close();
});
