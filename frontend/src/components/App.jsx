import React, { useState, useEffect } from "react";
import Header from "./Header";
import Footer from "./footer";
import Note from "./Note";
import CreateArea from "./CreateArea";

function App() {
  const [notes, setNotes] = useState([]);

  // Fetch notes from backend on component mount
  useEffect(() => {
    fetchNotes();
  }, []);

  // Function to fetch all notes from backend
  function fetchNotes() {
    fetch("http://localhost:5000/notes")
      .then((res) => res.json())
      .then((data) => setNotes(data))
      .catch((err) => console.error("Error fetching notes:", err));
  }

  // Function to add a new note
  function addNote(note) {
    fetch("http://localhost:5000/notes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(note),
    })
      .then((res) => res.json())
      .then((savedNote) => {
        setNotes((prevNotes) => [...prevNotes, savedNote]);
      })
      .catch((err) => console.error("Error saving note:", err));
  }

  // Function to delete a note
  function deleteNote(id) {
    fetch(`http://localhost:5000/notes/${id}`, {
      method: "DELETE",
    })
      .then((res) => {
        if (res.ok) {
          setNotes((prevNotes) => prevNotes.filter((note) => note._id !== id));
        }
      })
      .catch((err) => console.error("Error deleting note:", err));
  }

  return (
    <div>
      <Header />
      <CreateArea onAdd={addNote} />

      {notes.map((noteItem) => (
        <Note
          key={noteItem._id}
          id={noteItem._id}
          title={noteItem.title}
          content={noteItem.content}
          onDelete={deleteNote}
        />
      ))}

      <Footer />
    </div>
  );
}

export default App;