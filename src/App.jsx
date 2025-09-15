import React, { useState, useCallback } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const addTask = useCallback(() => {
    const trimmedInput = input.trim();
    if (!trimmedInput) return;

    const newTask = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      text: trimmedInput,
      completed: false,
    };

    setTasks((prev) => [...prev, newTask]);
    setInput("");
  }, [input]);

  const toggleTask = useCallback((id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setEditText("");
    }
  }, [editingId]);

  const startEdit = useCallback((id, text) => {
    setEditingId(id);
    setEditText(text);
  }, []);

  const saveEdit = useCallback(() => {
    const trimmed = editText.trim();
    if (!trimmed) {
      setEditingId(null);
      setEditText("");
      return;
    }
    setTasks((prev) =>
      prev.map((task) =>
        task.id === editingId ? { ...task, text: trimmed } : task
      )
    );
    setEditingId(null);
    setEditText("");
  }, [editText, editingId]);

  const cancelEdit = useCallback(() => {
    setEditingId(null);
    setEditText("");
  }, []);

  const filteredTasks = tasks.filter((task) => {
    switch (filter) {
      case "active":
        return !task.completed;
      case "completed":
        return task.completed;
      default:
        return true;
    }
  });

  const handleKeyPress = (e) => {
    if (e.key === "Enter") addTask();
  };

  const handleEditKeyPress = (e) => {
    if (e.key === "Enter") saveEdit();
    else if (e.key === "Escape") cancelEdit();
  };

  return (
    <div className="app-container">
      <h1 className="app-title">✨ Todo Master</h1>
      <p className="app-subtitle">Stay organized and productive</p>

      <div className="input-section">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="What needs to be done?"
          className="task-input"
        />
        <button onClick={addTask} className="add-btn">Add</button>
      </div>

      <div className="filter-buttons">
        <button
          onClick={() => setFilter("all")}
          className={filter === "all" ? "active" : ""}
        >
          All
        </button>
        <button
          onClick={() => setFilter("active")}
          className={filter === "active" ? "active" : ""}
        >
          Active
        </button>
        <button
          onClick={() => setFilter("completed")}
          className={filter === "completed" ? "active" : ""}
        >
          Completed
        </button>
      </div>

      <ul className="task-list">
        {filteredTasks.length === 0 ? (
          <p className="empty-message">No tasks yet!</p>
        ) : (
          filteredTasks.map((task) => (
            <li key={task.id} className={task.completed ? "completed" : ""}>
              {editingId === task.id ? (
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyPress={handleEditKeyPress}
                  onBlur={saveEdit}
                  autoFocus
                  className="edit-input"
                />
              ) : (
                <span onDoubleClick={() => startEdit(task.id, task.text)}>
                  {task.text}
                </span>
              )}
              <div className="actions">
                {editingId !== task.id && (
                  <button onClick={() => startEdit(task.id, task.text)}>✏️</button>
                )}
                <button onClick={() => deleteTask(task.id)}>🗑️</button>
                <button onClick={() => toggleTask(task.id)}>✔️</button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default App;
