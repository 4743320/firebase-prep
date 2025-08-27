import React from 'react'
import './Dashboard.css'
import { auth } from '../firebaseConfig'
import { signOut } from 'firebase/auth'
import TestCard from './TestCard'

const DashBoard = () => {
  const user = auth.currentUser

  return (
    <div className="dashboard-container">
      {user && (
        <div className="user-card">
          <img
            src={user.photoURL || 'https://via.placeholder.com/100'}
            alt="Profile"
            className='user-avatar'
          />
          <h3>{user.displayName || user.email}</h3>
          <button className="logout-btn" onClick={() => signOut(auth)}>LogOut</button>
        </div>
      )}
      <div className="cards-container">
         <TestCard
          title="KAPLAN OFFICIAL SAT TEST"
          description="4 modules Digital Sat Test."
          route="/start-screen"
        />
        <TestCard
          title="SAT Math"
          description="Practice algebra, geometry, and word problems."
          route="/sat-math-practice"
        />
        <TestCard
          title="SAT English- Practice Questins-Information & Ideas"
          description="(35% WEIGHTAGE) - Central Ideas & Details"
          route="/sat-english"
        />
        <TestCard
          title="SAT English Practice Questions- Information & Ideas"
          description="(35% WEIGHTAGE) - Command of Evidence"
          route="/sat-englishCOE"
        />
          {/* <TestCard
          title="SAT English Practice Questions- Information & Ideas"
          description="(35% WEIGHTAGE) - Inference"
          route="/"
        />
          <TestCard
          title="SAT English Practice Questions- STD English Conventioins"
          description="(35% WEIGHTAGE) - Boundaries"
          route="/"
        />
          <TestCard
          title="SAT English Practice Questions- STD English Conventioins"
          description="(35% WEIGHTAGE) - Form,Sense & Structure"
          route="/"
        /> */}
      </div>
      
    </div>
  )
}

export default DashBoard
