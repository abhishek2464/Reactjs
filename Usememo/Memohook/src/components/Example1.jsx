import React from 'react'
import { useMemo, useState } from 'react'
function Example1() {
    const [countOne, setCountOne] = useState(0);
    const incrementOne = () => {
        setCountOne(countOne + 1);  
    }
    const isEven = useMemo(() => {
        let i = 0;
        while (i < 2000000000) i++;
        return countOne % 2 === 0;
    }, [countOne]);
  return (
    <div>
      <div>
        <button onClick={incrementOne}>Count One- {countOne}</button>
        <span>{isEven ? 'Even' : 'Odd'}</span>
      </div>
    </div>
  )
}

export default Example1
