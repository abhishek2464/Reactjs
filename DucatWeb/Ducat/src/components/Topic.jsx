import React from 'react'
import insuranceImg1 from './pictures/insurance-02.webp' 
import insuranceImg2 from './pictures/insurance-01.webp'
import insuranceImg3 from './pictures/image.png'
import insuranceImg4 from './pictures/insurance-04.webp'

function Topic() {
  return (<>
  <div className='topic'>
    <div className='topic1 T'>
      <img src={insuranceImg1} alt="Insurance1" />
      <h3>Learn the essential skills</h3>
    </div>
    <div className='topic2 T'>
      <img src={insuranceImg2} alt="Insurance2" />
      <h3>Learn the essential skills</h3>
    </div>
    <div className='topic3 T'>
      <img src={insuranceImg3} alt="Insurance3" />
      <h3>Learn the essential skills</h3>
    </div>
    <div className='topic3 T'>
      <img src={insuranceImg4} alt="Insurance4" />
      <h3>Learn the essential skills</h3>
    </div>
    </div>
    </>
  )
}

export default Topic

