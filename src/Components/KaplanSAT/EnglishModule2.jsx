import React, { useState, useEffect } from 'react';
import './EnglishModule.css';
import questions from '../KaplanSAT/data/kaplanquestions/eng_module2.json';
import { useNavigate } from 'react-router-dom';

// ✅ Firebase helper
import { saveScore } from '../saveScore';

const EnglishModule2 = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answers, setAnswers] = useState({});
  const navigate = useNavigate();

  const currentQuestion = questions[currentIndex];

  // Restore previous selection when navigating
  useEffect(() => {
    setSelectedOption(answers[currentIndex] || null);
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
    if (currentIndex < questions.length - 1) setCurrentIndex(currentIndex + 1);
  };

  const handleBack = () => {
    saveAnswer();
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  const handleSubmit = async () => {
    saveAnswer(); // ✅ Ensure last question is saved

    let calculatedScore = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.answer) calculatedScore++;
    });

    try {
      await saveScore("English Module 2", calculatedScore);
      console.log("English Module 2 Score saved!");
    } catch (err) {
      console.error("Failed to save score:", err);
    }

    navigate('/break-timer'); // ✅ Go to break before next module
  };

  return (
    <div className="test-container">
      <div className="test-header">
        <div className="section-info">
          <h2>Module 2:</h2>
          <p>Reading and Writing</p>
        </div>
      </div>

      <div className="test-main">
        {/* Passage */}
        <div className="passage">
          <p>{currentQuestion.passage}</p>
        </div>

        {/* Question + Options */}
        <div className="question-panel">
          <div className="question-header">
            <span className="question-id">{currentQuestion.id}</span>
            <button 
              className="mark-review"
              onClick={() => console.log("Mark for review:", currentQuestion.id)}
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
            <button className="btn back" onClick={handleBack} disabled={currentIndex === 0}>
              Back
            </button>
            <button
              className="btn-next"
              onClick={() => currentIndex === questions.length - 1 ? handleSubmit() : handleNext()}
            >
              {currentIndex === questions.length - 1 ? "Next Module" : "Next"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnglishModule2;
