import { useContext } from "react";
import { usercontext } from "./context/Usercontext";

export default function Checkout() {
  const { user } = useContext(usercontext);
  return <div>Checkout as {user} </div>;
}
