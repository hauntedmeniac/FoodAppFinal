import { useReducer, useState } from "react";
export default function Usereducer3() {
  const [count, setcount] = useState(0);
  const [state, dispatch] = useReducer(reducer, { count: 0, Incrementby: 1 });
  function reducer(state, action) {
    if (action.type == "increment") {
      return { ...state, count: state.count + state.Incrementby }; //state + action.payload
    }
    if (action.type == "decrement") {
      return { ...state, count: state.count - state.Incrementby }; //state - action.payload
    }
    if (action.type == "setincrement") {
      return { ...state, Incrementby: action.payload };
    }
  }
  return (
    <div>
      <div>
        <input
          value={state.Incrementby}
          onChange={(e) =>
            dispatch({ type: "setincrement", payload: Number(e.target.value) })
          }
        />
      </div>
      <div>
        usesreducer3:
        {state.count}
      </div>
      <button onClick={() => dispatch({ type: "increment" })}>
        {" "}
        r Increment{" "}
      </button>
      <button onClick={() => dispatch({ type: "decrement" })}>
        r Decrement
      </button>
    </div>
  );
}
