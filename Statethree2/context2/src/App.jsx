import React from "react";
import './App.css';
import Acomp from "./components/Acomp.jsx";
import Mcomp from "./components/Mcomp.jsx"; 
import Rcomp from "./components/Rcomp.jsx";
import Vcomp from "./components/Vcomp.jsx";
import AAcomp from "./components/AAcomp.jsx"; 

export const UserContext = React.createContext();

function App() {
  let data = "Hello";

  return (
    <>
      <UserContext.Provider value={data}>
        <Acomp />
        <Mcomp></Mcomp>
        <Rcomp></Rcomp>
        <Vcomp></Vcomp>
        <AAcomp></AAcomp>
      </UserContext.Provider>
  
    </>
  );
}

export default App;
