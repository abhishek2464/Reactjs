import React, { useContext } from 'react';
import { UserContext } from '../App.jsx';
function AB() {
  const user = useContext(UserContext);
  return (
    <>
      <div>
        <h1>ABcomp <span>👋 {user}</span></h1>


      </div>
    </>
  );
}

export default AB;