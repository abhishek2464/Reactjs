import React from 'react'
import { useEffect } from 'react'

function About() {
  useEffect(() => {
    document.title = "About" 
  }, [])
  return (<>
    <div style={{
        backgroundImage: "url('https://media.istockphoto.com/id/2193410425/photo/grunge-paper-texture-or-background.jpg?b=1&s=612x612&w=0&k=20&c=tCbuRGodJxHQSLgHkA31l3uDKgzcYaH9N0u1B3A3Nwg=')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        height:"93.4vh",
     }}>
      <h1 style={{padding:"50px", margin:"0px"}}>*About Gram Panchayat Logwala*</h1>
      <p style={{padding:"50px", margin:"0px", fontSize:"20px"}}>
      Gram Panchayat Logwala is a local self-government institution that serves as the grassroots level of administration in the village of Logwala. It is responsible for the overall development and welfare of the village community. The Gram Panchayat is composed of elected representatives from the village, including a Sarpanch (head) and other members who work together to address various issues and implement government schemes at the village level.
      </p>
    </div>
  </>
  )
}

export default About
