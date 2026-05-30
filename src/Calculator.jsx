import React, { useState } from 'react'
import Display from './Display'
import ControlButton from './ControlButton'
import "./calculatorStyle.css"

const Calculator = () => {
  const [displayValue,setDisplayValue] = useState(0);
  return (
    <div id='mainCalculator'>
        <Display inputValue={displayValue}/>
        <ControlButton displayValue={displayValue} setDisplayValue={setDisplayValue}/>
      
    </div>
  )
}

export default Calculator;
