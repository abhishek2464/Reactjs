import React, { useContext } from 'react';
import { UserContext } from '../App.jsx';
import W from './W.jsx';
import X from './X.jsx';  
import Y from './Y.jsx';
import Z from './Z.jsx';
function Vcomp() {
  const user = useContext(UserContext);
  return (
    <>
      <div>
        <h1>Vcomp <span>👋 {user}</span></h1>
        <W></W>
        <X></X>
        <Z></Z>
        <Y></Y>
        
      </div>
    </>
  );
}

export default Vcomp;