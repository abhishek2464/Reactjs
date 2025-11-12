import { UserContext } from '../App.jsx';
import React, { useContext } from 'react';

function Jcomp() {
  const user = useContext(UserContext);

  return (
    <>
      <div>
        <h1>Jcomp <span>👋 {user}</span></h1>

      </div>
    </>
  );
}

export default Jcomp;
