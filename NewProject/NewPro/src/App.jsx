import Home from './components/Home.jsx'
import Page1 from './components/Page1.jsx'
import Page2 from './components/Page2.jsx'
import React from 'react'
import { Link, Route, Routes, NavLink } from 'react-router-dom'


function App() {
  return (
    <>
      <div className='links'>
            <Link to="/"><button className='btn home'>Home</button></Link>
            <Link to="/page1"><button className='btn insert'>Page1</button></Link>
            <Link to="/page2"><button className='btn three'>Page2</button></Link>
      </div>
            <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/page1' element={<Page1 />} />
            <Route path='/page2' element={<Page2 />} />
            </Routes>
    </>
  )
}

export default App