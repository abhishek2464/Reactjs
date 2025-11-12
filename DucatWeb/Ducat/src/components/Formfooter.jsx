import React from 'react'
import axios from 'axios';
import { useState, useEffect } from 'react';
function Formfooter() {
    useEffect(() => {
        document.title = 'Form Footer';
    }, []);
    const [formData, setFormData] = useState({ name: "", email: "", number: "", course: "", branch: " " });
    const submitHandler= async(e) => {
        e.preventDefault();
        try{
            const res = await axios.post("https://687bdb45b4bc7cfbda878324.mockapi.io/crud-react", formData);
            console.log("Form Submitted:", res.data);
            setFormData({ name: "", email: "", number: "", course: "", branch: " " });
        }
        catch(err){
            console.error("POST error:", err);
    }
    }
  return (<>
    <div className='formfooter'>
        <form onSubmit={submitHandler}>
            <input
            type="text"
            placeholder="Full Name"
            value={formData.name}
            onChange={e => setFormData({ ...formData, name: e.target.value })}
            required
            />

            <input
            type="email"
            placeholder="Email Adress"
            value={formData.email}
            onChange={e => setFormData({ ...formData, email: e.target.value })}
            required
            />

            <input
            type="number"
            placeholder="Phone Number"
            value={formData.number}
            onChange={e => setFormData({ ...formData, number: e.target.value })}
            required
            />

            <input
            type="text"
            placeholder="Select a Course"
            value={formData.course}
            onChange={e => setFormData({ ...formData, course: e.target.value })}
            required
            />

 
            <input
            type="text"
            placeholder="Select a branch"
            value={formData.course}
            onChange={e => setFormData({ ...formData, branch: e.target.value })}
            required
            />
            <button style={{ width:"150px", backgroundColor:"yellow"}} type="submit">Submit</button>
        </form>
        </div>
 </> )
}

export default Formfooter
