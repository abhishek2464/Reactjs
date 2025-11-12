import { UserContext } from '../App.jsx';
import React, { useContext } from 'react';
import Lcomp from './Lcomp';

function Kcomp() {
  const user = useContext(UserContext);

  return (
    <>
      <div>
        <h1>Kcomp <span>👋 {user}</span></h1>
        <Lcomp />

      </div>
    </>
  );
}

export default Kcomp;
