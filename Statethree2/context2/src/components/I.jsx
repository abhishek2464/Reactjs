import React, { useContext } from 'react';
import { UserContext } from '../App.jsx';
function I() {
  const user = useContext(UserContext);
  return (
    <>
      <div>
        <h1>Icomp <span>👋 {user}</span></h1>

      </div>
    </>
  );
}

export default I;