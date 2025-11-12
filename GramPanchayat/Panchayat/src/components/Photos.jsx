import React from 'react'
import { useEffect } from 'react'

function Photos() {
  useEffect(() => {
    document.title = "Photos"
  }, [])
    const photos = [
    {Link:"https://thumbs.dreamstime.com/b/print-345493734.jpg" , title: "Sarpanch", Name: "Veer Bahadur ", Age: "55" },
    {Link:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxnCU99HOeraKzlTMUTRDhLn7-IBAKT3zMPQ&s" , title: "Sachive", Name: "Abhishek Singh", Age: "23" },
    {Link:"https://clipart-library.com/data_images/122649.png" , title: "Voice-Sachive", Name: "Avinash", Age: "25" },
    {Link:"https://thumbs.dreamstime.com/b/indian-old-man-indian-villagers-indian-old-man-indian-villagers-sarpanch-vector-illustration-indian-farmer-portrait-345538907.jpg" , title: "Voice_Sacrpanch", Name: "Abhay", Age: "52" },
  ];
  return (<>
    <div style={{
        backgroundImage: "url('https://media.istockphoto.com/id/2193410425/photo/grunge-paper-texture-or-background.jpg?b=1&s=612x612&w=0&k=20&c=tCbuRGodJxHQSLgHkA31l3uDKgzcYaH9N0u1B3A3Nwg=')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        height:"93.4vh",
     }}>
    <h1 style={{margin:"0", padding:"20px"}}>*Panchayat Members*</h1>
    <div className="photos">
  
      {photos.map((photos, i) => (
        <div key={i} className="card">
          <div className="cards">
          {photos.Link && <img src={photos.Link} alt={photos.title} style={{width:"200px", height:"150px"}} />  }
          <h3>{photos.title}</h3>
          <p><b>Name:</b> {photos.Name}</p>
          <p><b>Age:</b> {photos.Age}</p>
        </div>
        </div>
      ))}
  
    </div>
    </div>
    </>
  )
}

export default Photos
