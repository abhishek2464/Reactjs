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
        <div className='content' style={{
        backgroundImage: "url('https://st2.depositphotos.com/3591429/12552/i/450/depositphotos_125524360-stock-photo-diversity-friends-near-wall-with.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
     }}>

      </div>
      </div>
    </>
  )
}

export default Home
