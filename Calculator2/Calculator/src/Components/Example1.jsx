import React from 'react'
import { useState } from 'react'; 

function Example1() {
    
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput('');
    setResult('');
  };

  const calculate = () => {
    try {
      setResult(eval(input)); // eval() is used here for simplicity
    } catch (error) {
      setResult('Error');
    }
  };
  return (
    <div>
      
    </div>
  )
}

export default Example1
