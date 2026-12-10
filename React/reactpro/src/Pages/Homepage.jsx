import {useNavigate} from "react-router-dom";
import {useState} from "react";

export default function Homepage() {
  const [username, setusername] =useState("");
  const navigate = useNavigate();
  function Handleclick (){
navigate ("/Dashboard/Profile", {state:{username}})
  }
  return (
  <div>
    this is the homepage
    <input type="text" value={username} onChange={(e)=>setusername(e.target.value)} />
<button onClick={Handleclick}> Go to Profile </button>
  </div>
  );
}
