import { UserContext } from '../App.jsx';
import React, { useContext } from 'react';

function Gcomp() {
  const user = useContext(UserContext);

  return (
    <>
      <div>
        <h1>Gcomp <span> 👋 {user}</span></h1>

      </div>
    </>
  );
}

export default Gcomp;