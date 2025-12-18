import React, { useState } from "react";
import "./NoteBook.css";

const NoteBook = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [task, setTask] = useState([]);

  function handleTitle(e) {
    setTitle(e.target.value);
  }

  function handleContent(e) {
    setContent(e.target.value);
  }

  function handleSubmit(e) {
    

    if (title.trim() && content.trim()) {
      const copyTask = [...task];
      copyTask.push({ title, content });
      setTask(copyTask);
      setTitle("");
      setContent("");
    } else {
      alert("Please enter both title and content!");
    }
  }

  return (
    <div className="container">
      <h1 className="heading">📝 My Notebook</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={handleTitle}
          className="input"
        />

        <textarea
          placeholder="Enter your content"
          value={content}
          onChange={handleContent}
          className="textarea"
        ></textarea>

        <button onClick={handleSubmit} className="btn">
          Add Note
        </button>
      </div>

      <div className="notes-container">
        {task.map((e, index) => (
          <div key={index} className="note-card">
            <h3 className="note-title">{e.title}</h3>
            <p className="note-content">{e.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NoteBook;
``