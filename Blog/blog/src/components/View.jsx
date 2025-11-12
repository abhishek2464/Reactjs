import axios from "axios";
import { Link } from "react-router-dom";
import React, { useEffect, useState } from "react";

function View() {
  const [users, setUsers] = useState([]);

  const fetchData = () => {
    axios
      .get("https://687bdb45b4bc7cfbda878324.mockapi.io/crud-react")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error("Failed fetching users:", err));
  };

  useEffect(() => {
    document.title = "Read Users";
    fetchData();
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
      <div className="view">
        <h1 style={{ textAlign: "center" }}>Data</h1>
        <hr />
        <table border={1} width="100%">
          <thead>
            <tr>
              <th>Name</th>
              <th>Class</th>
              <th>Section</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.class}</td>
                <td>{u.section}</td>
                <td>
                  <Link to={`/update/${u.id}`}>Edit</Link>
                </td>
                <td>
                 <button style={{background:'none', border:"none"}} onClick={() => deleteUser(u.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default View;

