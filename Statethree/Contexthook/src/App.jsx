import React from "react";
import './App.css';
import Acomp from "./Components/Acomp.jsx";
export const UserContext = React.createContext();
export const UserChanel = React.createContext();
export const Userpanel = React.createContext();

function App() {
  let data = "Hello";
  let channel = "Ducat";
  let panel = "Panel";
  return (
    <>
      <UserContext.Provider value={data}>
        <UserChanel.Provider value={channel}>
          <Userpanel.Provider value={panel}>
             <Acomp />
            </Userpanel.Provider>
        </UserChanel.Provider> 
      </UserContext.Provider>
  
    </>
  );
}

export default App;
