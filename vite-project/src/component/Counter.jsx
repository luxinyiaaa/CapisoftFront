import { useState } from "react";

export default function Counter() {
  const [count, setcount] = useState(0);
  const [incrementBy, setIncrementBy] = useState(1);
  function increase() {
    setcount(count + incrementBy);
  }
  function decrease() {
    setcount(count - incrementBy);
  }
  function increaseIncrement() {
    setIncrementBy(incrementBy + 1);
  }
  function decreaseincrement() {
    setIncrementBy(incrementBy - 1);
  }

  return (
    <div>
      <h1>The count value is:{count}</h1>
      <button onClick={increase}>increase</button>
      <button onClick={decrease}>decrease</button>

      <h1>The increase increment is:{incrementBy}</h1>
      <button onClick={increaseIncrement}>increase increment</button>
      <button onClick={decreaseincrement}>decrease increment</button>
    </div>
  );
}
