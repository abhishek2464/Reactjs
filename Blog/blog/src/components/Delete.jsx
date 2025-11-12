import React from 'react'
import { useEffect } from 'react';
function Delete() {
    useEffect(() => {
    document.title = 'Delete';
  }, []);
  return (
    <div className='mainform'>
      <h1 style={{textAlign
: 'center', color: 'blue', fontSize: '2rem'
      }}>Delete</h1>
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
      <button style={{marginTop:"10px"}} className='formbtn'>Delete</button>
    </form>
    </div>
    </div>
  )
}

export default Delete
