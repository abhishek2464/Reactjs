import Certificate from './Certificate'
import Course from './Course'
import Ducat from './Ducat'
import Guidance from './Guidance'
import Home from './Home'
import Others from './Others'
import Placement from './Placement'
import Registration from './Registration'
import Training from './Training'
import React from 'react'


import { Link, Route, Routes } from 'react-router-dom'


function Header() {
  return (
    <>
      <div className='header'>
        <header className='navbar'>
          <div className='next-header'>
            
            <Link to="/ducat">
            <img className='img1' src="https://www.ducatindia.com/_next/image?url=%2Fstatic%2Fimages%2Flogo.png&w=256&q=75" alt="Ducat Logo" />
           </Link>
           <Link to="/"><button className='btn home'>Home</button></Link>
            <Link to="/course"><button className='btn insert'>Course</button></Link>
            <Link to="/placements"><button className='btn three'>Placements</button></Link>
            <Link to="/training"><button className='btn four'>Corporate Training</button></Link>
            <Link to="/registration"><button className='btn five'>Online Registration</button></Link>
            <Link to="/certificate"><button className='btn insert'>Certificate</button></Link>
            <Link to="/guidance"><button className='btn insert'>Career Guidance</button></Link>
            <Link to="/others"><button className='btn insert'>Others</button></Link>
          </div>
        </header>

        <main className='blog-main' style={{
        backgroundImage: "url('https://png.pngtree.com/thumb_back/fh260/background/20240919/pngtree-a-background-of-orange-blue-and-yellow-gradients-with-gritty-appearance-image_16233934.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
     }}>
          <Routes>
            <Route path='/ducat' element={<Ducat />} />
            <Route path='/' element={<Home />} />
            <Route path='/course' element={<Course />} />
            <Route path='/placement' element={<Placement />} />
            <Route path='/training' element={<Training />} />
            <Route path='/registration' element={<Registration />} />
            <Route path='/certificate' element={<Certificate/>} />
            <Route path='/guidance' element={<Guidance/>} />
            <Route path='/others' element={<Others/>} />
            </Routes>
        </main>
        <article className='blog-article'></article>
      </div>
    </>
  )
}

export default Header
