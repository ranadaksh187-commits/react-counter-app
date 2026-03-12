import { useState } from "react";
import "./Counter.css";

function Counter() {

  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="counter-container">

      <h2 className="count">{count}</h2>

      <div className="buttons">

        <button className="inc" onClick={increment}>
          Increment
        </button>

        <button className="dec" onClick={decrement}>
          Decrement
        </button>

        <button className="reset" onClick={reset}>
          Reset
        </button>

      </div>

    </div>
  );
}

export default Counter;