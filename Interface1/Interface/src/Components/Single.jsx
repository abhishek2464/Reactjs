import axios from 'axios';
import React from 'react'
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

function Single() {
    const [resData, setResData] = useState([]);
    const { id } = useParams();
    useEffect(() => {
        document.title = 'Single User';
        axios.get(`https://687bdb45b4bc7cfbda878324.mockapi.io/crud-react/${id}`)
            .then(res => {      
                setResData(res.data);
            })
            .catch(err => console.error("Failed fetching user:", err));     
    }, []);
  return (
    <div>
      <div>
        <h1>Single user data {id}</h1>
        <hr />
        <div className='single'>
        <h2>Name: {resData.name}</h2>
        <h2>Email: {resData.email}</h2>
        <h2>Mobile: {resData.mobile}</h2>
        <h2>Id: {resData.id}</h2>
        </div>
      </div>
    </div>
  )
}

export default Single
