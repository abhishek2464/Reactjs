import React, { useContext } from 'react';
import { UserContext } from '../App.jsx';
function X() {
  const user = useContext(UserContext);
  return (
    <>
      <div>
        <h1>Xcomp <span>👋 {user}</span></h1>

      </div>
    </>
  );
}

export default X;