import { useContext, useState } from "react";
import { usercontext } from "./context/Usercontext";

export default function Login() {
  const { user, setuser } = useContext(usercontext);
  const [value, setvalue] = useState("");
  function handlesubmit(e) {
    e.preventDefault();
    setuser(value);
  }
  return (
    <div>
      <form onSubmit={handlesubmit}>
        <input
          value={value}
          onChange={(e) => setvalue(e.target.value)}
          type="text"
        />
        <button type="submit">submit</button>
      </form>
    </div>
  );
}
