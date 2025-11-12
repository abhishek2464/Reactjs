import React from 'react'
import { useEffect } from 'react'

function Members() {
  useEffect(() => {
    document.title = "Members"
  }, [])
  return (<>
    <div style={{
        backgroundImage: "url('https://media.istockphoto.com/id/2193410425/photo/grunge-paper-texture-or-background.jpg?b=1&s=612x612&w=0&k=20&c=tCbuRGodJxHQSLgHkA31l3uDKgzcYaH9N0u1B3A3Nwg=')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        height:"93.4vh",
     }}>
    <h1 style={{margin:"0", padding:"20px"}}>*Panchayat Members List*</h1>
    <div className="members" style={{padding:"20px", color:"black", fontSize:"18px"}}>
      <h2>1. Veer Bahadur (Sarpanch) - Age: 55</h2>
      <h2>2. Abhishek Singh (Sachive) - Age: 23</h2>
      <h2>3. Avinash (Voice-Sachive) - Age: 25</h2>
      <h2>4. Abhay (Voice-Sarpanch) - Age: 52</h2>  
     </div>
    </div>
    </>
  )
}

export default Members
