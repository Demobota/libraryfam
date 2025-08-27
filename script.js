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
    }

}