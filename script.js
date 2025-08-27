const library = {};
function Book(title, author, coverImage) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.isRead = false;
    this.coverImage = coverImage;
    this.visible = true;
    this.read = function() {
        this.isRead = true;
    }
    this.info = function(){
        return `${this.title} by ${this.author}, ${this.isRead ? 'read' : 'not read yet'}`;
    }
}