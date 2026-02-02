import "./counter.css";
import { useState } from "react";
export default function Counter() {
  const [count, setCount] = useState(0);
  const initialCount = 0;
  function Increment() {
    setCount(count + 1);
  }
  function Decrement() {
    setCount(count - 1);
  }
  function Reset() {
    setCount(initialCount);
  }

  return (
    <div>
      <h1>COUNT: {count}</h1>
      <span>
        <a href="#" className="new-btn" onClick={Increment}>
          INCREMENT
        </a>
        <a href="#" className="new-btn" onClick={Decrement}>
          DECREMENT
        </a>
        <a href="#" className="new-btn" onClick={Reset}>
          RESET
        </a>
      </span>
    </div>
  );
}
