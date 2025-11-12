import React, { useContext } from 'react';

import { UserContext, Userpanel } from '../App.jsx';

function Ecomp() {
  const user = useContext(Userpanel);

  return (
    <>
      <div>
        <h1>Ecomp <span>👋 {user}</span></h1>

      </div>
    </>
  );
}

export default Ecomp;
