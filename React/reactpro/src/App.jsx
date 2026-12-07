import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from "./Pages/Homepage.jsx";
import Dashboard from "./Pages/Dashboard.jsx";
import Pagenotfound from "./Pages/Pagenotfound.jsx";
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
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/Dashboard" element={<Dashboard />} />
        <Route path="*" element={<Pagenotfound />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
