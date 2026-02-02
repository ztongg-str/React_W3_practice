import { useState } from "react";
import "./App.css";

function App() {
  //function that show task and can delete using delete function when called
  function TodoItem({ text, onRemove }) {
    return (
      <li>
        {text} <button onClick={onRemove}>Delete</button>
      </li>
    );
  }

  const [list, setList] = useState(["Task 1", "Task 2"]);
  const [input, setInput] = useState("");

  //add task
  const addTask = () => {
    setList([...list, input]);
  };

  //delete task
  const deleteTask = (index) => {
    setList(list.filter((_, i) => i !== index));
  };

  return (
    <div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter your task"
      />
      <button onClick={addTask}>Add</button>
      <ul>
        {list.map((val, index) => (
          <TodoItem key={index} text={val} onRemove={() => deleteTask(index)} />
        ))}
      </ul>
    </div>
  );
}

export default App;
