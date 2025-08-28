const library = {};
function Book(title, author, coverImage, pagesr) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.isRead = false;
    this.coverImage = coverImage;
    this.pagesr= pagesr;
    this.read = function() {
        this.isRead = true;
    }
    this.info = function(){
        return `${this.title} by ${this.author}, ${this.isRead ? 'read' : 'not read yet'}`;
    }
}
const popup = document.getElementsByClassName("popup")[0];
function popupy(){
    if (popup.style.display === "none"|| popup.style.display === "") {
      popup.style.display = "grid"; // show it again
    } else {
      popup.style.display = "none"; // hide it
      document.getElementById('popuper').reset();
    }

}
const bookNameInput = document.getElementById("bookname");
const coverInput = document.getElementById("cover");
const pagesReadInput = document.getElementById("pagesread");
const totalPagesInput = document.getElementById("totalpages");
const authorInput = document.getElementById("author");
const descriptionInput = document.getElementById("description");
function addbook(event) {
  event.preventDefault(); // stop form from reloading page

  const bookDiv = document.createElement('div');
  bookDiv.className = 'book';

  const img = document.createElement('img');
  img.className = 'book-cover';

  // ✅ handle file input properly
  if (coverInput.files && coverInput.files[0]) {
    img.src = URL.createObjectURL(coverInput.files[0]);
  } else {
    img.src = ""; // fallback if no file selected
  }

  const title = document.createElement('h2');
  title.className = 'book-title';
  title.textContent = bookNameInput.value;

  const author = document.createElement('h3');
  author.className = 'book-author';
  author.textContent = authorInput.value;

  const description = document.createElement('p');
  description.className = 'book-description';
  description.textContent = descriptionInput.value;
  
  const closebtn = document.createElement('div');
  closebtn.className = 'rembook';
  closebtn.textContent= 'X';
    closebtn.onclick = function() {
        bookDiv.remove();
    };

    // Store pages read and total pages as properties on the bookDiv
    bookDiv.pagesRead = pagesReadInput.value;
    bookDiv.totalPages = totalPagesInput.value;

    bookDiv.appendChild(closebtn);
  bookDiv.appendChild(img);
  bookDiv.appendChild(title);
  bookDiv.appendChild(author);
  bookDiv.appendChild(description);
    bookDiv.onclick= function(){
        alert(`amount read ${bookDiv.pagesRead}/${bookDiv.totalPages}`)
    };
  document.querySelector('#container').appendChild(bookDiv);
  popupy()
}



