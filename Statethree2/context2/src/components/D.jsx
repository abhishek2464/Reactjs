import React, { useContext } from 'react';
import { UserContext } from '../App.jsx';
function D() {
  const user = useContext(UserContext);
  return (
    <>
      <div>
        <h1>Dcomp <span>👋 {user}</span></h1>

      </div>
    </>
  );
}

export default D;