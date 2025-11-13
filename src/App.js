import React, { useState } from "react";
import BookList from "./components/BookList";
import BookForm from "./components/BookForm";
import "./App.css";

function App() {
  const [selectedBook, setSelectedBook] = useState(null);
  const [refresh, setRefresh] = useState(false);

  const handleSave = () => {
    setSelectedBook(null);
    setRefresh(!refresh);
  };

  return (
    <div className="App">
      <h1>Library Management System</h1>
      <BookForm selectedBook={selectedBook} onSave={handleSave} />
      <BookList key={refresh} onEdit={setSelectedBook} />
    </div>
  );
}

export default App;
