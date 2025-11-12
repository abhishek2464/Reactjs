import React from 'react'
import { useEffect } from 'react'
function Home() {
  useEffect(() => {
    document.title = "Home - Gram Panchayat Logwala"
  }, [])
  return (<>
      <h1 style={{padding:"250px"}}>Welcome to Gram Panchayat Logwala</h1>

    </>
  )
}

export default Home
