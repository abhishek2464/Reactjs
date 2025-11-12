import axios from 'axios'
import {  useEffect, useState } from 'react'
import './App.css'

function App() {
  const [posts, setPosts] = useState([])
  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/comments')
      .then(response => {
        setPosts(response.data)
      })
      .catch(error => {
        console.error('Error fetching data:', error)
      })
  }, [])
  return (
    <>
    <div className="App">
      {posts.map(post => (
        <div key={post.id} className="post">
          <h3>{post.name}</h3>
          <p>{post.body}</p>
          <small>{post.email}</small>
        </div>
      ))}
    </div>
    </>
  )
}

export default App
