import React from 'react'
import { useEffect } from 'react'

function Links() {
  useEffect(() => {
    document.title = "Links "
  }, [])
  return (<>
    <div style={{
        backgroundImage: "url('https://media.istockphoto.com/id/2193410425/photo/grunge-paper-texture-or-background.jpg?b=1&s=612x612&w=0&k=20&c=tCbuRGodJxHQSLgHkA31l3uDKgzcYaH9N0u1B3A3Nwg=')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        height:"93.4vh",
     }}>
    <h1 style={{margin:"0", padding:"20px"}}>*Social Media Links*</h1>
    <div className="links" style={{padding:"20px", color:"black", fontSize:"18px"}}>
      <h2><a href='https://www.facebook.com/MinistryOfPanchayatiRaj/'>facebook</a></h2>
      <h2><a href='https://twitter.com/panchayatrajmin?lang=en'>Twitter</a></h2>
      <h2><a href='https://www.instagram.com/panchayatrajmin/?hl=en'>Instagram</a></h2>
      <h2><a href='https://www.youtube.com/@PanchayatiRajMinistry'>Youtube</a></h2>
      <h2><a href='https://www.linkedin.com/company/ministry-of-panchayati-raj/'>Linkedin</a></h2>
      <h2><a href='https://panchayat.gov.in/'>Official Website</a></h2>

    </div>
    </div>
    </>
  )
}

export default Links
