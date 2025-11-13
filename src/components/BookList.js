import React, { useEffect, useState } from "react";
import api from "../services/api";

const BookList = ({ onEdit }) => {
  const [books, setBooks] = useState([]);

  const loadBooks = async () => {
    try {
      const res = await api.get("/books");
      setBooks(res.data);
    } catch (err) {
      console.error("Error loading books:", err);
    }
  };

  const deleteBook = async (id) => {
    await api.delete(`/books/${id}`);
    loadBooks();
  };

  useEffect(() => {
    loadBooks();
  }, []);

  return (
    <div className="book-list">
      <h2>Library Books</h2>
      <table>
        <thead>
          <tr>
            <th>Book Id</th>
            <th>Title</th>
            <th>Author</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.bookId}>
              <td>{book.bookId}</td>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>
                <button onClick={() => onEdit(book)}>Edit</button>
                <button onClick={() => deleteBook(book.bookId)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BookList;
