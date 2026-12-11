import "./App.css";
import { createContext, useState } from "react";
import Checkout from "./Checkout";
import Login from "./Login";
import { Userprovider } from "./context/Usercontext.jsx";

//import { BrowserRouter, Routes, Route } from "react-router-dom";
//import Homepage from "./Pages/Homepage.jsx";
//import Dashboard from "./Pages/Dashboard.jsx";
//import Pagenotfound from "./Pages/Pagenotfound.jsx";
//import Nav from "./Nav.jsx";
//import Settings from "./Pages/Settings.jsx";
//import Profile from "./Pages/Profile.jsx";
//import Products from "./Pages/Products.jsx";
//import Usereducer1 from "./Usereducer1";
//import Usereducer2 from "./Usereducer2";
//import Usereducer3 from "./Usereducer3";
//import BankReducer from "./BankReducer";
// import Apppage from "./Apppage";
//  {/* <Usereducer1 />
//  <Usereducer2 />
//<Usereducer3 />
//   <BankReducer /> */}
// <>
//     <Apppage />
// </>
function App() {
  return (
    <div>
      <Userprovider>
        <Login />
        {/* <input
          type="text"
          value={user}
          onChange={(e) => setuser(e.target.value)}
        /> */}
        <Checkout />
      </Userprovider>

      {/* <BrowserRouter>
    <Nav/> 
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/Products/:id" element={<Products />} />
        <Route path="/Dashboard" element={<Dashboard />}>
       <Route path="Settings" element={<Settings/>}/>
       <Route path="Profile" element={<Profile/>}/>
        </Route>
        <Route path="*" element={<Pagenotfound />} />
      </Routes>
    </BrowserRouter> */}
    </div>
  );
}
export default App;
