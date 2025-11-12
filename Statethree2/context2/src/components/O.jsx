import React, { useContext } from 'react';
import { UserContext } from '../App.jsx';
function O() {
  const user = useContext(UserContext);
  return (
    <>
      <div>
        <h1>Ocomp <span>👋 {user}</span></h1>

      </div>
    </>
  );
}

export default O;