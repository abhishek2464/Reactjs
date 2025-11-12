import React, { useContext } from 'react';
import { UserContext } from '../App.jsx';
function Z() {
  const user = useContext(UserContext);
  return (
    <>
      <div>
        <h1>Zcomp <span>👋 {user}</span></h1>

      </div>
    </>
  );
}

export default Z;