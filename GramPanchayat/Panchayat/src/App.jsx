import Home from './components/Home'
import About from './components/About'
import Photos from './components/Photos'
import News from './components/News'
import Members from './components/Members'
import Contact from './components/Contact'
import Links from './components/Links'

import { Link, Route, Routes } from 'react-router-dom'
import './App.css'

function App() {
  return (
    <>
    <div className=''>
      <nav className='blog-nav'><h2 style={{color:"yellowgreen"}}>Gram Panchayat Logwala</h2></nav>
      <div className='blog'>
        <header className='blog-header'>
          <div className='header'>
            <Link to="/"><button className='btn home'>Home</button></Link>
            <Link to="/about"><button className='btn home'>About</button></Link>
            <Link to="/photos"><button className='btn home'>Photo Gallary</button></Link>
            <Link to="/news"><button className='btn home'>News</button></Link>
            <Link to="/members"><button className='btn home'>PAnchayat Members List</button></Link>
            <Link to="/contact"><button className='btn home'>Contact</button></Link>
            <Link to="/links"><button className='btn home'>Social Media</button></Link>

          </div>
        </header>

        <main className='blog-main' style={{
        backgroundImage: "url('https://sss.embibe.com/images/video_backgrounds/ba2340b5-c232-4bb9-9fe6-47e98df220d5_3x.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
     }}>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/about' element={<About />} />
            <Route path='/photos' element={<Photos />} />
            <Route path='/news' element={<News />} />
            <Route path='/members' element={<Members />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/links' element={<Links />} />
            <Route path='*' element={<h1></h1>} />

            
            </Routes>
        </main>
       
      </div>
      </div>
    </>
  )
}

export default App

