import React from 'react'
import { useEffect } from 'react'

function News() {
  useEffect(() => {
    document.title = "News"
  }, [])
  return (<>
    <div style={{
        backgroundImage: "url('https://media.istockphoto.com/id/2193410425/photo/grunge-paper-texture-or-background.jpg?b=1&s=612x612&w=0&k=20&c=tCbuRGodJxHQSLgHkA31l3uDKgzcYaH9N0u1B3A3Nwg=')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        height:"93.4vh",
     }}>
    <h1 style={{margin:"0", padding:"20px"}}>*News*</h1>
    <div className="news" style={{padding:"20px", color:"black", fontSize:"18px"}}>
      <h2>Upcoming Village Festival</h2>
      <p>We are excited to announce the annual village festival will take place on October 15th. Join us for a day of fun, food, and festivities!</p>

      <h2>New Health Center Opening</h2>
      <p>A new health center is set to open next month, providing essential medical services to our community. Stay tuned for more details.</p>

      <h2>Road Improvement Project</h2>
      <p>The Panchayat has approved a road improvement project to enhance connectivity within the village. Construction will begin in November.</p>
      <h2>Water Supply Upgrade</h2>
      <p>We are pleased to inform you that the water supply system is being upgraded to ensure clean and reliable water for all residents. The project is expected to be completed by December.</p>
      <h2>Community Meeting Scheduled</h2>
      <p>A community meeting is scheduled for September 30th at the village hall. All residents are encouraged to attend and share their thoughts on upcoming projects.</p>
    </div>
    </div>
    </>
  )
}

export default News
