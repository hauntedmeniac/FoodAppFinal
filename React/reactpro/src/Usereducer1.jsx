import { useReducer, useState } from "react";
export default function Usereducer1() {
  const [count, setcount] = useState(0);
  const [state, dispatch] = useReducer(reducer, 0);
  function reducer(state, action) {
    if (action.type == "increment") {
      return state + action.payload;
    }
    if (action.type == "decrement") {
      return state - action.payload;
    }
  }
  return (
    <div>
      <div>
        usesreducer:
        {state}
      </div>
      <button onClick={() => dispatch({ type: "increment", payload: 1 })}>
        {" "}
        r Increment{" "}
      </button>
      <button onClick={() => dispatch({ type: "decrement", payload: 1 })}>
        r Decrement
      </button>
      <div>
        usestate:
        {count}
      </div>
      <button onClick={() => setcount(count + 1)}>Increment</button>
      <button onClick={() => setcount(count - 1)}>Decreament</button>
    </div>
  );
}
