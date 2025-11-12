import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function Update() {
  const [user, setUser] = useState({ name: '', email: '', mobile: '' });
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

  return (
    <form onSubmit={submitHandler}>
      <input type="text" value={user.name}
        onChange={e => setUser({ ...user, name: e.target.value })} />
      <input type="email" value={user.email}
        onChange={e => setUser({ ...user, email: e.target.value })} />
      <input type="text" value={user.mobile}
        onChange={e => setUser({ ...user, mobile: e.target.value })} />
      <button type="submit">Update User</button>
    </form>
  );
}

export default Update;


