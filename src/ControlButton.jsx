import React from 'react'
import "./calculatorStyle.css"

const ControlButton = (props) => {
    const {displayValue,setDisplayValue} = props;

    const appendButton=(event)=>{
        if(event.target.innerText === 'C'){
            setDisplayValue(0);
        }
        else if(event.target.innerText === 'X'){
            setDisplayValue(0);
        }
        else if (event.target.innerText === '='){
            try{
                setDisplayValue(eval(displayValue).toString());
            }
            catch {
                setDisplayValue('Error'); 
            }

        }
        else {
            setDisplayValue(prev => (prev === 0 ? event.target.innerText : prev += event.target.innerText));
        }
       
    }

    const appendToRemove =()=>{
        
        if (displayValue.length > 1){
         setDisplayValue(displayValue.slice(0,-1));
        }
        else{
        setDisplayValue(0);
        }


    }

  return (
    <div id='buttonTags'>
        <div className='buttonRow'>
            <button onClick={appendButton}>%</button>
            <button onClick={appendToRemove}>CE</button>
            <button onClick={appendButton}>C</button>
            <button onClick={appendButton}>*</button>
        </div>
        <div className='buttonRow'>
            <button onClick={appendButton}>7</button>
            <button onClick={appendButton}>8</button>
            <button onClick={appendButton}>9</button>
            <button onClick={appendButton}> X</button>
        </div>
        <div className='buttonRow'>
            <button onClick={appendButton}>4</button>
            <button onClick={appendButton}>5</button>
            <button onClick={appendButton}>6</button>
            <button onClick={appendButton}>-</button>
        </div>
        <div className='buttonRow'>
            <button onClick={appendButton}>1</button>
            <button onClick={appendButton}>2</button>
            <button onClick={appendButton}>3</button>
            <button onClick={appendButton}>+</button>
        </div>
        <div className='buttonRow'>
            <button onClick={appendButton}>/</button>
            <button onClick={appendButton}>0</button>
            <button onClick={appendButton}>.</button>
            <button onClick={appendButton}>=</button>
        </div>
    </div>
  )
}

export default ControlButton
