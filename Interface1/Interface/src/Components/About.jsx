import React from 'react'
import { useEffect } from 'react';

 function About() {
   useEffect(() => {
    document.title = 'About Us';
  }, []);
  return (<>
    <div>
      <h1 style={{textAlign
: 'center', color: 'blue', fontSize: '2rem'
      }}>About Us</h1>
      <div className='form'>
      <form>
      <label>Enter your name:
        <input type="text" />
      </label><br />
      <label>Enter your number:
        <input type="text" />
      </label><br />
      <label>Enter your email:
        <input type="text" />
      </label><br />
    </form>
    <button className='formbtn'>Submit</button>
    </div>
    </div>
    </>
  )
}
export default About
