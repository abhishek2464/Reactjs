import React, { useContext } from 'react';
import { UserContext } from '../App.jsx';
function S() {
  const user = useContext(UserContext);
  return (
    <>
      <div>
        <h1>Scomp <span>👋 {user}</span></h1>

      </div>
    </>
  );
}

export default S;