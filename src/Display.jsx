import React from 'react'
import "./calculatorStyle.css"

const Display = (props) => {
    const {inputValue} = props;

    
  return (
    <div id='displayShow'>
        <div id='calculatorDisplay'>
            <h1><b>🧮 Calculator</b></h1>
            <p className='firstP'>-</p>
            <p>[]</p>
            <p>x</p>
        </div>
        <h1>Standard</h1>
        <input type='text' value={inputValue}  readOnly/>
      
    </div>
  )
}

export default Display
