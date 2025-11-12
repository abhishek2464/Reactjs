
import { Link, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Components/Home'
import Insert from './Components/Insert'
import Read from './Components/Read'
import About from './Components/About'
import Update from './Components/Update'
import Delete from './Components/Delete'
import Single from './Components/Single'
function App() {

  return (
    <>
     <div>
     <div className='header'>
      <Link to="/"><button className='btn one'>Home </button></Link>
      <Link to="/insert"><button className='btn insert'>Insert</button></Link>
      <Link to="/about"><button className='btn two'>About us</button></Link>
      <Link to="/read"><button className='btn three'>Read</button></Link>
  
      <Link to="/update"><button className='btn four'>Update</button></Link>
   
      <Link to="/delete"><button className='btn five'>Delete</button></Link>
      </div>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/Insert' element={<Insert />} />
        <Route path='/About' element={<About/>} />
        <Route path='/Read' element={<Read/>} />
        <Route path='/update' element={<Update/>} />
        <Route path='/delete' element={<Delete/>} />
        <Route path='/single/:id' element={<Single/>} />
        <Route path='/update/:id' element={<Update/>} />
        <Route path='/delete/:id' element={<Delete/>} />
        <Route path='*' element={<h1>Page Not Found</h1>} />
      </Routes>

    </div>
    </>
  )
}

export default App
