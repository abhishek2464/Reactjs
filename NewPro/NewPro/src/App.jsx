import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Page1 from './components/Page1'
import Page2 from './components/Page2'
import Page3 from './components/Page3'
import Page4 from './components/Page4'

function App() {
  return (
    <>
    <div className='head'>
      <ul>
        <li><Link to="pageone">pageone</Link></li>
        <li><Link to="pagetwo">pagetwo</Link></li>
        <li><Link to="pagethree">pagethree</Link></li>
        <li><Link to="pagefour">pagefour</Link></li>
      </ul>
    </div>

    <Routes>
      <Route path='pageone'element={<Page1/>}></Route>
      <Route path='pagetwo'element={<Page2/>}></Route>
      <Route path='pagethree'element={<Page3/>}></Route>
      <Route path='pagefour'element={<Page4/>}></Route>
    </Routes>
    </>
  )
}

export default App