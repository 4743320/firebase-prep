import React from 'react'
import { AuthProvider } from  './AuthContext'
import Login from './Components/Login'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import DashBoard from './Components/DashBoard'
import 'katex/dist/katex.min.css'
import 'katex/dist/katex.js'
import SatMath from './Components/SatMath'
import ScorePage from './Components/ScorePage'
import RecentScoreCard from './Components/RecentScoreCard'
import SatEnglish from './Components/SatEnglish'
import SatEnglishScore from './Components/SatEnglishScore'
import SatEnglishCOE from './Components/SatEnglishCOE'
import StartScreen from './Components/KaplanSAT/StartScreen'
import EnglishModule1 from './Components/KaplanSAT/EnglishModule1'
import EnglishModule2 from './Components/KaplanSAT/EnglishModule2'
import BreakTimer from './Components/KaplanSAT/BreakTimer'
import MathModule1 from './Components/KaplanSAT/MathModule1'
import MathModule2 from './Components/KaplanSAT/MathModule2'
import ScoreCard from './Components/KaplanSAT/ScoreCard'
import SatMathPractice from './Components/SatMathPractice'



const App = () => {
  return (
   <AuthProvider>
   <Router>
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/dashboard' element={<DashBoard />} />
        <Route path='/sat-math-practice' element={<SatMathPractice />} />
        <Route path='/score' element={<ScorePage />} />
        <Route path ='/recentScore' element={<RecentScoreCard/>}/>
        <Route path ='/sat-english' element={<SatEnglish/>}/>
        <Route path ='/sat-english-score' element={<SatEnglishScore/>}></Route>
        <Route path ='/sat-englishCOE' element ={<SatEnglishCOE/>} />
        
        <Route path ='/start-screen' element={<StartScreen/>}/>
        <Route path ='/english-module-1' element={<EnglishModule1/>}/>
        <Route path ='/english-module-2' element={<EnglishModule2/>}/>
        <Route path='/break-timer' element={<BreakTimer/>}/>
        <Route path='/math-module-1' element={<MathModule1/>}/>
        <Route path='/math-module-2' element={<MathModule2/>}/>
        <Route path="/scorecard" element={<ScoreCard />} />
        
      </Routes>
    </Router>
    </AuthProvider>
  )
}

export default App
    
