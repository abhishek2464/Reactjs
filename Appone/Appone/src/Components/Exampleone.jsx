
import React, { useState } from 'react'
function Exampleone() 
{
  const [name, setName] = useState({Name: '', Email: '', Mobnum:''});
  const [color, setColor]= useState({color1:"blue", color2:"red", color3:"green"});
  return (<>
  <div className='exampleone'>
  <div className='header'>
    <h1>My App</h1>
  </div>
  <div className='main'>
    <div className='container'>
      <div className='input'>
        <input type='text'
        value={name.Name}
        placeholder='Name'
        onChange={(e) => setName({...name, Name: e.target.value})}
        />
           <input
            type='color'
            value={color.color1}
            onChange={(e) => setColor({ ...color, color1: e.target.value })}
          />
        <br/>
        <input type='text'
        value={name.Email}
        placeholder='Mail'
        onChange={(e) => setName({...name, Email: e.target.value})}
        />
          <input
            type='color'
            value={color.color2}
            onChange={(e) => setColor({ ...color, color2: e.target.value })}
          />
        <br/>
        <input type='text'
        value={name.Mobnum}
        placeholder='Number'
        onChange={(e) => setName({...name, Mobnum: e.target.value})}
        />
          <input
            type='color'
            value={color.color3}
            onChange={(e) => setColor({ ...color, color3: e.target.value })}
          />
        <br/>
        <button className='submit'>Submit</button>
        </div>

    </div>
        <div className='output' style={{
        backgroundImage: "url('https://png.pngtree.com/thumb_back/fh260/background/20210814/pngtree-business-gradient-geometric-gray-square-abstract-simple-gray-background-image_759189.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
     }}>
        <div className='output-box' style={{
        backgroundImage: "url('https://t3.ftcdn.net/jpg/03/91/46/10/360_F_391461057_5P0BOWl4lY442Zoo9rzEeJU0S2c1WDZR.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
     }}>
        <h1 style={{color:color.color1}}>{name.Name}</h1>
        <h1 style={{color:color.color2}}>{name.Email}</h1>
        <h1 style={{color:color.color3}}>{name.Mobnum}</h1>
        </div>
        </div>
    </div>
    </div>
    </>
  )
}

export default Exampleone
