import React from 'react'
import { useEffect } from 'react';

function Home() {
    useEffect(() => {
    document.title = 'Home Page';
  }, []);
  return (<>
    <div>
      <h1 style={{textAlign
: 'center', color: 'blue', fontSize: '2rem'
      }}>Welcome to the Home Page</h1>
        <div className='content' >

      </div>
      </div>
    </>
  )
}

export default Home