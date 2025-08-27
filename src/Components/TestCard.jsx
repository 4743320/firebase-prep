import React from 'react'
import { Route, useNavigate } from 'react-router-dom'
import './TestCard.css'


const TestCard = ({title,description, route}) => {

const navigate =useNavigate()


    const handleClick=()=> {
    navigate(route)
}

    return (
    <div className='test-card' onClick={handleClick}>
        
        <h2>{title}</h2>
        <p>{description}</p>
        <button className='start-btn'> Start Test</button>
    
    </div>
        



)
}

export default TestCard