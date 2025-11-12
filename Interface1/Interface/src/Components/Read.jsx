import axios from "axios";
import { Link } from "react-router-dom";
import React, { useEffect, useState } from "react";

function Read() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    document.title = "Read Users";
    axios.get("https://687bdb45b4bc7cfbda878324.mockapi.io/crud-react")
      .then(res => setUsers(res.data))
      .catch(err => console.error("Failed fetching users:", err));
  }, []);  
    const deleteUser = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      axios
        .delete(`https://687bdb45b4bc7cfbda878324.mockapi.io/crud-react/${id}`)
        .then(() => {
          fetchData(); // refresh list after deletion
        })
        .catch((err) => console.error("Delete failed:", err));
    }
  };

  return (
    <>
      <h1>View User Data</h1>
      <hr />
      <table border={1} width="100%">
        <thead>
          <tr><th>Name</th>
          <th>Email</th>
          <th>Mobile</th>
          <th>Action</th>
          <th>Edit</th>
          <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.mobile}</td>
              <td><Link to={`/single/${u.id}`}>Single View</Link></td>
              <td><Link to={`/update/${u.id}`}>Edit</Link></td>
              <td><Link to={`/delete/${u.id}`}>delete</Link></td>
              
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default Read;

