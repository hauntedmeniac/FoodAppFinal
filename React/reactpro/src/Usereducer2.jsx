import { useReducer, useState } from "react";
export default function Usereducer2() {
  const [count, setcount] = useState(0);
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  function reducer(state, action) {
    if (action.type == "increment") {
      return { ...state, count: state.count + action.payload }; //state + action.payload
    }
    if (action.type == "decrement") {
      return { ...state, count: state.count - action.payload }; //state - action.payload
    }
  }
  return (
    <div>
      <div>
        usesreducer2:
        {state.count}
      </div>
      <button onClick={() => dispatch({ type: "increment", payload: 1 })}>
        {" "}
        r Increment{" "}
      </button>
      <button onClick={() => dispatch({ type: "decrement", payload: 1 })}>
        r Decrement
      </button>
    </div>
  );
}
