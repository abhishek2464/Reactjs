import Insert from './components/Insert'
import View from './components/View'
import Update from './components/Update'
import Delete from './components/Delete'
import Home from './components/Home'

import { Link, Route, Routes } from 'react-router-dom'
import './App.css'

function App() {
  return (
    <>
      <nav className='blog-nav'><h2 style={{color:"yellowgreen"}}>My App</h2></nav>
      <div className='blog'>
        <header className='blog-header'>
          <div className='header'>
            <Link to="/"><button className='btn home'>Home</button></Link>
            <Link to="/insert"><button className='btn insert'>Insert</button></Link>
            <Link to="/view"><button className='btn three'>View</button></Link>
            <Link to="/update"><button className='btn four'>Update</button></Link>
            <Link to="/delete"><button className='btn five'>Delete</button></Link>
          </div>
        </header>

        <main className='blog-main' style={{
        backgroundImage: "url('https://png.pngtree.com/thumb_back/fh260/background/20240919/pngtree-a-background-of-orange-blue-and-yellow-gradients-with-gritty-appearance-image_16233934.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
     }}>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/insert' element={<Insert />} />
            <Route path='/view' element={<View />} />
            <Route path='/update' element={<Update />} />
            <Route path='/delete' element={<Delete />} />
            <Route path='/update/:id' element={<Update/>} />
            <Route path='/delete/:id' element={<Delete/>} />
            <Route path='*' element={<h1>Page Not Found</h1>} />
            </Routes>
        </main>
        <article className='blog-article'></article>
      </div>
    </>
  )
}

export default App
