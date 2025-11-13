import React, { useState, useEffect } from "react";
import api from "../services/api";

const BookForm = ({ selectedBook, onSave }) => {
  const [formData, setFormData] = useState({ title: "", author: "" });

  useEffect(() => {
    if (selectedBook) setFormData(selectedBook);
  }, [selectedBook]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.bookId) {
      await api.put(`/books/${formData.bookId}`, formData);
    } else {
      await api.post("/books", formData);
    }
    setFormData({ title: "", author: "" });
    onSave();
  };

  return (
    <div className="book-form">
      <h2>{formData.bookId ? "Edit Book" : "Add New Book"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <input
          name="author"
          placeholder="Author"
          value={formData.author}
          onChange={handleChange}
          required
        />
        <button type="submit">
          {formData.bookId ? "Update" : "Add"}
        </button>
      </form>
    </div>
  );
};

export default BookForm;
