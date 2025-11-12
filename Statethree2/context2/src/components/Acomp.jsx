import React, { useContext } from 'react';
import { UserContext } from '../App.jsx';
import B from './B.jsx';
import D from './D.jsx';        
import E from './E.jsx';
import F from './F.jsx';    
import G from './G.jsx';
import C from './C.jsx';
import H from './H.jsx';    
import J from './J.jsx';
import I from './I.jsx';
import K from './K.jsx';
import L from './L.jsx';
function Acomp() {
  const user = useContext(UserContext);
  return (
    <>
      <div>
        <h1>Acomp <span>👋 {user}</span></h1>
        <B></B>
        <D></D>
        <E></E>
        <F></F>
        <G></G>
        <C></C>
        <H></H>
        <J></J>
        <I></I>
        <K></K>
        <L></L>

      </div>
    </>
  );
}

export default Acomp;
