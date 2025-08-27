import React, { useState, useEffect } from 'react';
import './SatEnglishCOE.css';
import questions from '../data/reading_questions.json';
import { useNavigate } from 'react-router-dom';

const SatEnglish = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answers, setAnswers] = useState({});

  const currentQuestion = questions[currentIndex];
  const navigate = useNavigate();

  // Restore selected option when navigating
  useEffect(() => {
    const prevAnswer = answers[currentIndex] || null;
    setSelectedOption(prevAnswer);
  }, [currentIndex, answers]);

  const handleOptionChange = (option) => {
    setSelectedOption(option);
  };

  const saveAnswer = () => {
    setAnswers(prev => ({
      ...prev,
      [currentIndex]: selectedOption
    }));
  };

  const handleNext = () => {
    saveAnswer();
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleBack = () => {
    saveAnswer();
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSubmit = () => {
    saveAnswer(); // Save last question's answer

    let calculatedScore = 0;
    questions.forEach((q, index) => {
      const correct = q.answer; // from your JSON
      if (answers[index] === correct) {
        calculatedScore++;
      }
    });

    // ✅ Send score to SatEnglishScore page
    navigate('/sat-english-score', {
      state: {
        score: calculatedScore,
        total: questions.length
      }
    });
  };

  return (
    <div className="test-container">
      <div className="test-header">
        <div className="section-info">
          <h2>Section 1, Module 1:</h2>
          <p>Reading and Writing</p>
        </div>
      </div>

      <div className="test-main">
        {/* Left: Passage */}
        <div className="passage">
          <p>{currentQuestion.passage}</p>
        </div>

        {/* Right: Question + Options */}
        <div className="question-panel">
          <div className="question-header">
  <span className="question-id">{currentQuestion.id}</span>
  <button 
    className="mark-review" 
    onClick={() => handleMarkForReview(currentQuestion.id)}
  >
    Mark for Review
  </button>
</div>

          <div className="question-text">
            {currentQuestion.question}
          </div>

          <div className="options">
            {Object.entries(currentQuestion.options).map(([letter, text]) => (
              <label key={letter} className="option">
                <input
                  type="radio"
                  name={`q${currentQuestion.id}`}
                  value={letter}
                  checked={selectedOption === letter}
                  onChange={() => handleOptionChange(letter)}
                />
                <span>{letter}: {text}</span>
              </label>
            ))}
          </div>

          <div className="nav-buttons">
            <button
              className="btn back"
              onClick={handleBack}
              disabled={currentIndex === 0}
            >
              Back
            </button>

            <button
              className="btn-next"
              onClick={() => {
                if (currentIndex === questions.length - 1) {
                  handleSubmit();
                } else {
                  handleNext();
                }
              }}
            >
              {currentIndex === questions.length - 1 ? "Submit" : "Next"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SatEnglish;
