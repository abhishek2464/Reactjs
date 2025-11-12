import React from 'react';
import Bcomp from './Bcomp';
import Ccomp from './Ccomp';
import { UserContext, UserChanel, Userpanel } from '../App.jsx';

function Acomp() {
  return (
    <>
      <UserContext.Consumer>
        {user => (
          <UserChanel.Consumer>
            {channel => (
              <Userpanel.Consumer>
                {panel => (
                  <div>
                    <h1>Acomp 👋 {user} {channel} {panel}</h1>
                    <Bcomp />
                    <Ccomp />
                  </div>
                )}
              </Userpanel.Consumer>
            )}
          </UserChanel.Consumer>
        )}
      </UserContext.Consumer>
    </>
  );
}

export default Acomp;
