import React from 'react'
import './Button.css';

const Button = (props) => {
  return (
    <button
     className='primary-btn'>
            
            {props.text}
            {props.icon}
    </button>

    
    
  )
}

export default Button