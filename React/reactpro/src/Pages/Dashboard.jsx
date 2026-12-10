import { Link, Outlet } from "react-router-dom"

export default function Dashboard() {
  return (
  <div>
    <ul>
      <li>  <Link to="Profile">Profile</Link></li>
       <li> <Link to="Settings">Settings</Link></li>
    </ul>
  
   
    this is the Dashboard
   <Outlet/></div>
  );
}
