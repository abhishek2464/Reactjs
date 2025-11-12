import React from 'react'
import { useEffect } from 'react'

function Contact() {
  useEffect(() => {
    document.title = "Contact"
  }, [])
  return (<>
    <div style={{
        backgroundImage: "url('https://media.istockphoto.com/id/2193410425/photo/grunge-paper-texture-or-background.jpg?b=1&s=612x612&w=0&k=20&c=tCbuRGodJxHQSLgHkA31l3uDKgzcYaH9N0u1B3A3Nwg=')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        height:"93.4vh",
     }}>
    <h1 style={{margin:"0", padding:"20px"}}>*Contact Us*</h1>
    <div className="contact" style={{padding:"20px", color:"black", fontSize:"18px"}}>
      <h2>Contact Information</h2>  
      <p><b>Address:</b> Gram Panchayat Office, Logwala Village, District XYZ, State ABC, PIN 123456</p>
      <p><b>Phoneno. Sarpanch:</b> +91-9876543210</p>
      <p><b>Phoneno. Sachiv:</b> +91-6376543210</p>
      <p><b>Phoneno Voice-Sarpanch:</b> +91-7856543210</p>
      <p><b>Phoneno Voice-Sachive:</b> +91-8356567210</p>
    </div>
    </div>
    </>
  )
}

export default Contact
