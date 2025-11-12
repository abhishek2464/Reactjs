import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Home() {
  useEffect(() => {
    document.title = 'Insert';
  }, []);

  const [user, setUser] = useState({  email: "", password: "" });

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("https://687bdb45b4bc7cfbda878324.mockapi.io/crud-react", user);
      console.log("Inserted:", res.data);
      setUser({ email: "", password: "" });
    } catch (err) {
      console.error("POST error:", err);
    }
  };

  return (
    <>
      <h1 style={{textAlign:'center', color:'blue'}}>Login Here</h1>
      <div className='form one'>
      <form onSubmit={submitHandler}>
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
          placeholder="Enter Your Password"
          value={user.mobile}
          onChange={e => setUser({ ...user, password: e.target.value })}
          required
        /><br/>
        <br/>
        <button style={{marginLeft:"60px"}} type="submit">Insert</button>
      </form>
      </div>
    </>
  );
}

export default Home;