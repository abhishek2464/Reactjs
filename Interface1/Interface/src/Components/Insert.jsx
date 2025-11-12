import axios from 'axios';
import React, { useState, useEffect } from 'react';

function Insert() {
  useEffect(() => {
    document.title = 'Insert';
  }, []);

  const [user, setUser] = useState({ name: "", email: "", mobile: "" });

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("https://687bdb45b4bc7cfbda878324.mockapi.io/crud-react", user);
      console.log("Inserted:", res.data);
      setUser({ name: "", email: "", mobile: "" });
    } catch (err) {
      console.error("POST error:", err);
    }
  };

  return (
    <>
      <h1 style={{textAlign:'center', color:'blue'}}>Insert User Data</h1>
      <div className='form one'>
      <form onSubmit={submitHandler}>
        <input
          type="text"
          placeholder="Enter Your Name"
          value={user.name}
          onChange={e => setUser({ ...user, name: e.target.value })}
          required
        />
        <br/>
        <br/>
        <input
          type="email"
          placeholder="Enter Your Email"
          value={user.email}
          onChange={e => setUser({ ...user, email: e.target.value })}
          required
        />
        <br/>
        <br/>
        <input
          type="text"
          placeholder="Enter Your Mobile"
          value={user.mobile}
          onChange={e => setUser({ ...user, mobile: e.target.value })}
          required
        /><br/>
        <br/>
        <button style={{marginLeft:"60px"}} type="submit">Insert</button>
      </form>
      </div>
    </>
  );
}

export default Insert;
