import axios from "axios";
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  // GET TODOS
  const fetchTodos = async () => {
    const res = await axios.get("http://localhost:5000/api/todos");
    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // ADD TODO
  const addTodo = async () => {
    if (input.trim() === "") return;

    const isExist = todos.some(
      (todo) => todo.title.toLowerCase() === input.toLowerCase()
    );

    if (isExist) {
      alert("Todo already exists!");
      return;
    }

   if (isEditing) {
  const res = await axios.put(
    `http://localhost:5000/api/todos/update/${editId}`,
    { title: input }
  );

  const updatedTodos = todos.map((todo) =>
    todo._id === editId ? res.data : todo
  );

  setTodos(updatedTodos);
  setIsEditing(false);
  setEditId(null);
  setInput("");
  return;
}
    const res = await axios.post("http://localhost:5000/api/todos/add", {
      title: input,
    });

    setTodos([res.data, ...todos]);
    setInput("");
  };

  // DELETE TODO
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/todos/delete/${id}`);
    setTodos(todos.filter((todo) => todo._id !== id));
  };

  // EDIT TODO
  const handleEdit = (todo) => {
    setInput(todo.title);
    setIsEditing(true);
    setEditId(todo._id);
  };

  return (
    <div className="app">
      <div className="todo-card">
        <h1 className="title">Todo App</h1>

        <div className="input-row">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add your new todo"
            className="todo-input"
          />

          <button
            onClick={addTodo}
            className={`add-btn ${isEditing ? "update-btn" : ""}`}
          >
            {isEditing ? "Update" : "Add"}
          </button>
        </div>

        <ul className="todo-list">
          {todos.map((todo, index) => (
            <li key={todo._id} className="todo-item">
              <span className="todo-text">
                {index + 1}. {todo.title}
              </span>

              <button
                className="edit-btn"
                onClick={() => handleEdit(todo)}
              >
                ✏️
              </button>

              <button
                className="delete-btn"
                onClick={() => handleDelete(todo._id)}
              >
                🗑️
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;