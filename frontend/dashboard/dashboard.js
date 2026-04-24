const modal = document.getElementById("modal");
const addBookBtn = document.getElementById("add-book-btn");
const closeBtn = document.getElementById("close-modal");
const submitForm = document.getElementById("submit-form");
const saveBookBtn = document.getElementById("add-book");
const booksTable = document.getElementById("books-table");
const tableBody = document.getElementById("table-body");
const emptystate = document.getElementById(emptystate);

const API_URL = "http://localhost:3000/api";
function showEmptystate(){
emptystate.classList.add('show');
booksTable.style.display='none'

}
function hidetEmptystate(){
 mptystate.classList.remove('show');
booksTable.style.display='flex' 
}
// submit books
async function handleBookSubmit(e) {
  e.preventDefault();
  const nameInput = document.getElementById("name").value;
  const descInput = document.getElementById("description").value;
  const authorInput = document.getElementById("author").value;
  const priceInput = document.getElementById("price").value;
  const imageSrc = document.getElementById("image").value;

  try {
    const response = await fetch(`${API_URL}/books`, {
      method: "POST",
      headers: {
        "CONTENT-TYPE": "application/json",
      },
      body: JSON.stringify({
        name: nameInput,
        description: descInput,
        author: authorInput,
        price: priceInput,
        image: imageSrc,
      }),
    });

    if (response.ok) {
      submitForm.reset();
      modal.style.display = "none";
    }
  } catch (error) {
    console.log(error);
  }
}

async function loadBooks() {
  try {
    const response = await fetch(`${API_URL}/books`);
    if (!response.ok) {
      console.log("something went wrong in getting books");
      return;
    }

    const books = await response.json();

    displayBooks(books)
  } catch (error) {
    console.log(error);
  }
}

function displayBooks(books) {
  tableBody.innerHTML = ''

  if (books.length === 0) {
    return console.log('there is no books found');

  }

  books.forEach((book, index) => {
    const row = createTableRow(book, index)
    tableBody.appendChild(row)
  });

}


function createTableRow(book, index) {
  const row = document.createElement('tr');
  row.innerHTML = `
    <td class='table-data'><strong>${index + 1}</strong></td>
    <td class='table-data' >${book.name}</td>
    <td class='table-data' >${book.author}</td>
    <td class='table-data' >${book.description}</td>
    <td class='table-data' >${book.price}</td>
    <td class='table-data' >
      <img src=${book.image} alt=${book.name} class='table-image'/>
    </td>
    <td>
      <div class='action-cell'>
      <button class='action-btn'>view</button>
      <button class='action-btn'>Edit</button>
      <button class='action-btn btn-delete' onclick='deleteBook(${book.id})'>delete</buton>
  
        
      </div>
    </td>
`

  return row
}

async function deleteBook(bookId) {
  if(confirm('are you sure to delete this book'))
  try {
    if (!bookId) {
      return console.log('missing book id');

    }
    const response = await fetch(`${API_URL}/books/${bookId}`, {
      method: 'DELETE'
    })
    if (response.ok) {
      alert('book delete successfully');
      loadBooks()

    } else {
      alert('error in deleting book')
    }

  }catch(err){
    console.log(err);
    
  }
  }


// dislay modal
addBookBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

saveBookBtn.addEventListener("click", handleBookSubmit);

document.addEventListener("DOMContentLoaded", loadBooks);
