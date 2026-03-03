import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'booksapp';
  readonly APIUrl = "http://localhost:5038/api/books/";

  constructor(private http: HttpClient) {}

  books: any = [];
  editingId: string | null = null;
  editData: any = {};

  refreshBooks() {
    this.http.get(this.APIUrl + 'GetBooks').subscribe(data => {
      this.books = data;
    });
  }

  ngOnInit() {
    this.refreshBooks();
  }

  addBook() {
    var newBook   = (<HTMLInputElement>document.getElementById("newBook")).value.trim();
    var newDesc   = (<HTMLInputElement>document.getElementById("newDesc")).value.trim();
    var newPrice  = (<HTMLInputElement>document.getElementById("newPrice")).value.trim();
    var newAuthor = (<HTMLInputElement>document.getElementById("newAuthor")).value.trim();
    var newGenre  = (<HTMLInputElement>document.getElementById("newGenre")).value.trim();
    var errorEl   = document.getElementById("formError");

    if (!newBook || !newDesc || !newPrice || !newAuthor || !newGenre) {
      errorEl!.style.display = 'block';
      return;
    }
    errorEl!.style.display = 'none';

    var formData = new FormData();
    formData.append("title",       newBook);
    formData.append("description", newDesc);
    formData.append("price",       newPrice.toString());
    formData.append("author",      newAuthor);
    formData.append("genre",       newGenre);

    this.http.post(this.APIUrl + 'AddBook', formData).subscribe(data => {
      alert(data);
      this.refreshBooks();
    });
  }

  startEdit(book: any) {
    this.editingId = book.id;
    this.editData = { title: book.title, author: book.author, desc: book.desc, genre: book.genre, price: book.price };
  }

  saveEdit(id: string) {
    var formData = new FormData();
    formData.append("title",       this.editData.title);
    formData.append("description", this.editData.desc);
    formData.append("price",       this.editData.price.toString());
    formData.append("author",      this.editData.author);
    formData.append("genre",       this.editData.genre);

    this.http.put(this.APIUrl + 'UpdateBook?id=' + id, formData).subscribe(data => {
      alert(data);
      this.editingId = null;
      this.refreshBooks();
    });
  }

  cancelEdit() {
    this.editingId = null;
    this.editData = {};
  }

  deleteBook(id: any) {
    this.http.delete(this.APIUrl + 'DeleteBook?id=' + id).subscribe(data => {
      alert(data);
      this.refreshBooks();
    });
  }
}
