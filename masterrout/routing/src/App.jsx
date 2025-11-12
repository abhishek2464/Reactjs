import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import Page from './components/Page'

function App() {
  return (
    <div>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/page1">Page 1</Link></li>
        <li><Link to="/page2">Page 2</Link></li>
      </ul>

      <Routes>
        <Route path='/' element={<Home />}>
          <Route path='/page' element={<Page />}></Route>
        </Route>

        <Route path='/page1' element={<h1>Page page 1</h1>}></Route>

        <Route path='/page2' element={<h1>Page 2</h1>}></Route>


        <Route path='*' element={<h1>Page Not Found</h1>}></Route>
      </Routes>










    </div>
  )
}

export default App