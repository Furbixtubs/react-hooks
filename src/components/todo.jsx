import { useState } from "react";

export default function ToDo() {
  const [todo, setTodo] = useState([]);
  const [input, setInput] = useState("");

  const handleChange = (e) => {
    setInput(e.target.value);
  };

  function addTodo() {
    if (!input.trim()) return;
    setTodo([...todo, input]);
    setInput("");
  }
  function deleteTodo(indexToDelete) {
    const updatedItems = todo.filter((todo, index) => index !== indexToDelete);
    setTodo(updatedItems);
  }
  return (
    <>
      <form>
        <label>
          Todo:
          <input type="text" value={input} onChange={handleChange} />
        </label>
        <button type="button" onClick={addTodo}>
          Add
        </button>
      </form>
      <ul>
        {todo.map((todo, index) => (
          <li key={index}>
            {todo}
            <button onClick={() => deleteTodo(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}
