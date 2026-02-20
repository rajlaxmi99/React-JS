import { useState } from "react";
import Navbar from "./components/Navbar";
import { v4 as uuidv4 } from "uuid";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  // Add Todo
  const handleAdd = () => {
    if (todo.trim() === "") return;

    setTodos([...todos, { id: uuidv4(), text: todo, isCompleted: false }]);
    setTodo("");
  };

  // Delete Todo
  const handleDelete = (id) => {
    setTodos(todos.filter((item) => item.id !== id));
  };

  // Edit Todo
  const handleEdit = (id) => {
    const itemToEdit = todos.find((item) => item.id === id);
    setTodo(itemToEdit.text);
    setTodos(todos.filter((item) => item.id !== id));
  };

  // Input Change
  const handleChange = (e) => {
    setTodo(e.target.value);
  };

  // Checkbox Toggle
  const handleCheckbox = (id) => {
    setTodos(
      todos.map((item) =>
        item.id === id
          ? { ...item, isCompleted: !item.isCompleted }
          : item
      )
    );
  };

  return (
    <>
      <Navbar />

      <div className="container mx-auto rounded-xl p-5 bg-violet-200 min-h-[80vh] border-2 mt-5">
        <h1 className="font-bold text-xl text-center">Your ToDo App</h1>

        {/* Add Todo */}
        <div className="addTodo my-5">
          <h2 className="text-lg font-bold">Add a ToDo</h2>

          <input
            onChange={handleChange}
            value={todo}
            type="text"
            className="border-2 w-1/2 bg-white p-1 rounded"
          />

          <button
            onClick={handleAdd}
            className="bg-pink-300 px-4 py-1 border-2 mx-4 rounded-lg hover:font-bold transition-all duration-200"
          >
            Add
          </button>
        </div>

        {/* Todo List */}
        <h2 className="font-bold text-xl">ToDo List</h2>

        <div className="todo_list">
          {todos.length === 0 && <p>No tasks available</p>}

          {todos.map((item) => (
            <div
              key={item.id}
              className="flex w-1/2 my-3 justify-between items-center bg-white p-2 rounded"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={item.isCompleted}
                  onChange={() => handleCheckbox(item.id)}
                />
                <span
                  className={item.isCompleted ? "line-through" : ""}
                >
                  {item.text}
                </span>
              </div>

              <div className="buttons">
                <button
                  onClick={() => handleEdit(item.id)}
                  className="bg-pink-200 px-3 py-1 border-2 mx-1 rounded-md hover:font-bold transition-all duration-200"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(item.id)}
                  className="bg-red-300 px-3 py-1 border-2 mx-1 rounded-md hover:font-bold transition-all duration-200"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;