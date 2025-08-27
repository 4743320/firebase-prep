import React from 'react'
import { useNavigate } from 'react-router-dom'

const StartScreen = () => {
 
 const navigate= useNavigate()
 const handleStart = ()=> {
    navigate('/english-module-1')
 }
 
 
 
    return (
    <div className='start-container'>
        <div className="start-card">
            <h1 className="start-title">KAPLAN SAT MOCK TEST</h1>
            <p className="start-subtitle">This test contains 2 English Modules and 2 Math Modules with a break in between.</p>
     
     <button onClick={handleStart} className='start-button'> Start Test</button>
        </div>

    </div>
  )
}

export default StartScreen