import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function Update() {
  const [user, setUser] = useState({ name: '', class: '', section: '' });
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`https://687bdb45b4bc7cfbda878324.mockapi.io/crud-react/${id}`)
      .then(res => setUser(res.data))
      .catch(err => console.error(err));
  }, [id]);

  const submitHandler = (e) => {
    e.preventDefault();
    axios.put(`https://687bdb45b4bc7cfbda878324.mockapi.io/crud-react/${id}`, user)
      .then(() => navigate('/read'))
      .catch(err => console.error(err));
  };

  return (<>
    <div className='mainform'>
    <h1 style={{textAlign:"center"}}>Update</h1>
    <div className='form two'>
    <form onSubmit={submitHandler}>
      <input type="text" value={user.name}
      placeholder="Enter Your Name"
        onChange={e => setUser({ ...user, name: e.target.value })} />
        <br/>
        <br/>
      <input type="number" value={user.class}
      placeholder="Enter Your class"
        onChange={e => setUser({ ...user, class: e.target.value })} />
       <br/>
       <br/>
      <input type="text" value={user.section}
      placeholder="Enter Your section"
        onChange={e => setUser({ ...user, section: e.target.value })} />
        <br/>
        <br/>
      <button type="submit">Update User</button>
    </form>
    </div>
    </div>
    </>
  );
}

export default Update;
