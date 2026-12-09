let books = [
  {
    name: "Harry Potter",
    price: "$30",
    Author: "J.K Rowling",
    id: "b1",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCS6hCv8w74vH4zZwh2DTLANBIX12nTcaBK7kg462idw&s=10",
  },
  {
    name: "Harry Potter",
    price: "$20",
    Author: "J.K Rowling",
    id: "b2",
    image:
      "https://i.guim.co.uk/img/media/9a19fedf27882429f0287ecf5ea24b0e5c582c3f/0_0_2359_3543/master/2359.jpg?width=700&quality=85&auto=format&fit=max&s=36e63d6a1c5bd5cd7df286ab4fe8d011",
  },
  {
    name: "Harry Potter",
    price: "$20",
    Author: "J.K Rowling",
    id: "b3",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCIpReJat0EAsEOHXUDEpA-zfvTK1zir93mpoz5tDK--9RwBbfy4tsKoM&s=10",
  },
  {
    name: "Harry Potter",
    price: "$20",
    Author: "J.K Rowling",
    id: "b4",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCS6hCv8w74vH4zZwh2DTLANBIX12nTcaBK7kg462idw&s=10",
  },
  {
    name: "Harry Potter",
    price: "$20",
    Author: "J.K Rowling",
    id: "b5",
    image:
      "https://i.guim.co.uk/img/media/9a19fedf27882429f0287ecf5ea24b0e5c582c3f/0_0_2359_3543/master/2359.jpg?width=700&quality=85&auto=format&fit=max&s=36e63d6a1c5bd5cd7df286ab4fe8d011",
  },
  {
    name: "Harry Potter",
    price: "$20",
    Author: "J.K Rowling",
    id: "b6",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCIpReJat0EAsEOHXUDEpA-zfvTK1zir93mpoz5tDK--9RwBbfy4tsKoM&s=10",
  },
];

const booksContainer = document.getElementById("books");
const bu1 = document.getElementById("bu1");
const bu2 = document.getElementById("bu2");

function Add(book) {
  const card = document.createElement("div");
  card.innerHTML = `<div class="card">
  <img class="card-image" src="${book.image}" alt="${book.name}">
  <div class="card-title">${book.name}</div>
  <div class="card-author">${book.Author}</div>
  <div class="card-button">
    <a href="bookInfo.html?id=${book.id}">
    <button>More Info</button>
    </a>
    <div class="card-price">${book.price}</div>
  </div>
</div>`;
  booksContainer.appendChild(card);
}

function ShowBooks() {
  books.forEach((book) => Add(book));
}

ShowBooks();
