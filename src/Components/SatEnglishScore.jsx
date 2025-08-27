{/*import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { db } from '../firebaseConfig'; // ✅ make sure this path is correct
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import './SatEnglishScore.css' 

const SatEnglishScore = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Extract score data from navigation state
  const { score, total } = location.state || {};

  useEffect(() => {
    // If no score data, redirect back to English test
    if (score === undefined || total === undefined) {
      navigate('/sat-english');
      return;
    }

    // Upload to Firebase
    const saveScore = async () => {
      try {
        await addDoc(collection(db, 'satEnglishScores'), {
          score: score,
          total: total,
          timestamp: serverTimestamp()
        });
        console.log('English score saved to Firebase');
      } catch (error) {
        console.error('Error saving score: ', error);
      }
    };

    saveScore();
  }, [score, total, navigate]);

  return (
    <div className="score-page">
      <h2>English Test Completed</h2>
      <p>Your Score: {score} / {total}</p>
      <button onClick={() => navigate('/')}>Go to Home</button>
      <button onClick={() => navigate('/sat-english')}>Retake Test</button>
    <div className="sat-english-score-bar">
  <div 
    className="sat-english-score-fill" 
    style={{ "--score-width": `${(score / total) * 100}%` }} 
  />
</div>

    </div>
    
  );
};

export default SatEnglishScore;*/}

import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { db } from '../firebaseConfig';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import './SatEnglishScore.css';

const SatEnglishScore = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { score, total } = location.state || {};

  useEffect(() => {
    if (score === undefined || total === undefined) {
      navigate('/sat-english');
      return;
    }

    const saveScore = async () => {
      try {
        await addDoc(collection(db, 'satEnglishScores'), {
          score: score,
          total: total,
          timestamp: serverTimestamp()
        });
        console.log('English score saved to Firebase');
      } catch (error) {
        console.error('Error saving score: ', error);
      }
    };

    saveScore();
  }, [score, total, navigate]);

  return (
    <div className="score-page">
      <div className="score-card">
        <h2>English Test Completed</h2>
        <p className="score-text">
          Your Score: <span className="score-number">{score} / {total}</span>
        </p>

        <div className="score-bar">
          <div
            className="score-fill"
            style={{ width: `${(score / total) * 100}%` }}
          />
        </div>

        <div className="score-buttons">
          <button className="back-btn" onClick={() => navigate('/')}>
            Go to Home
          </button>
          <button className="recent-btn" onClick={() => navigate('/sat-english')}>
            Retake Test
          </button>
        </div>
      </div>
    </div>
  );
};

export default SatEnglishScore;
