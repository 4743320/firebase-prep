{/*import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { db } from '../firebaseConfig';
import { addDoc, collection } from 'firebase/firestore'

const ScorePage = () => {
  const location = useLocation();
  const { score, total } = location.state || {};

  useEffect(() => {
    const saveScoreToFirestore = async () => {
      try {
        await addDoc(collection(db, 'satScores'), {
          score,
          total,
          timestamp: new Date(),
        });
        console.log('Score saved to Firebase!');
      } catch (error) {
        console.error('Error saving score:', error);
      }
    };

    if (score !== undefined) {
      saveScoreToFirestore();
    }
  }, [score, total]);

  return (
    <div className="score-container">
      <h2>Test Completed!</h2>
      <p>Your Score: {score} out of {total}</p>
    </div>
  );
};

export default ScorePage;*/}

import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { db } from '../firebaseConfig';
import { addDoc, collection } from 'firebase/firestore';
import './ScorePage.css'; // ✅ Import our new CSS

const ScorePage = () => {
  const location = useLocation();
  const navigate =useNavigate()
  const { score, total } = location.state || {};
  
 
 
  useEffect(() => {
    const saveScoreToFirestore = async () => {
      try {
        await addDoc(collection(db, 'satScores'), {
          score,
          total,
          timestamp: new Date(),
        });
        console.log('Score saved to Firebase!');
      } catch (error) {
        console.error('Error saving score:', error);
      }
    };

    if (score !== undefined) {
      saveScoreToFirestore();
    }
  }, [score, total]);

  return (
    <div className="score-page">
      <div className="score-card">
        <h2>🎯 Test Completed!</h2>
        <p className="score-text">
          You scored <span className="score-number">{score}</span> out of {total}
        </p>
        <div className="score-bar">
          <div
            className="score-fill"
            style={{ width: `${(score / total) * 100}%` }}
          ></div>
        </div>
        <button
          className="back-btn"
          onClick={() => window.location.href = '/dashboard'}
        >
          Back to Dashboard
        </button>

        <button onClick={()=>navigate('/recentscore')}>
          View your recent Score.

        </button>
      </div>
    </div>
  );
};

export default ScorePage;
