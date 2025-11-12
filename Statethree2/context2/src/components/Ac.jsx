import React, { useContext } from 'react';
import { UserContext } from '../App.jsx';
function Ac() {
  const user = useContext(UserContext);
  return (
    <>
      <div>
        <h1>Acomp <span>👋 {user}</span></h1>

      </div>
    </>
  );
}

export default Ac;