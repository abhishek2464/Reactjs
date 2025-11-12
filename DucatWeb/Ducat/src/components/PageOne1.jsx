import React from 'react'


function PageOne1() {
  return (
    <div className='pageone'>
      <div className='pageone-header'>
        <h1>
          We're thrilled to announce the opening of our new branch right in your city!
        </h1> 
        <div className='search' style={{height:"20px", width:"300px", borderRadius:"10px", border:"1px solid blue", padding:"10px"}}>Search Your Favourite Course Today.</div>
      </div> 
      <div className='img'>
        <img 
          src='https://www.ducatindia.com/_next/image?url=%2Fstatic%2Fbanner%2Fjaipur.png&w=828&q=75' 
          alt='Ducat Jaipur Branch Banner' 
        />
      </div>
    </div>
  )
}

export default PageOne1

