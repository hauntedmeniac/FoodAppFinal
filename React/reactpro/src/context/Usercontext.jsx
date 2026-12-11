import { createContext, useState } from "react";
const usercontext = createContext();
function Userprovider({ children }) {
  const [user, setuser] = useState("guest");
  return (
    <usercontext.Provider value={{ user, setuser }}>
      {children}
    </usercontext.Provider>
  );
}
export { Userprovider, usercontext };
