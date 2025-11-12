import React, { useContext } from 'react';
import { UserContext } from '../App.jsx';
function Ad() {
  const user = useContext(UserContext);
  return (
    <>
      <div>
        <h1>Adcomp <span>👋 {user}</span></h1>

      </div>
    </>
  );
}

export default Ad;