import React, { useState, useEffect } from 'react';
import './MathModule.css';
import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import questions from './data/kaplanquestions/math_module1.json';
import { useNavigate } from 'react-router-dom';

// ✅ Firebase helper
import { saveScore } from '../saveScore';

const MathModule1 = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answers, setAnswers] = useState({});
  const navigate = useNavigate();

  const currentQuestion = questions[currentIndex];

  // Restore previously selected answer when navigating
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
      [currentIndex]: selectedOption,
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

  const handleSubmit = async () => {
    // ✅ Save last selected answer before scoring
    const finalAnswers = {
      ...answers,
      [currentIndex]: selectedOption
    };

    // Calculate score
    let calculatedScore = 0;
    questions.forEach((q, index) => {
      if (finalAnswers[index] === q.answer) calculatedScore++;
    });

    try {
      await saveScore("Math Module 1", calculatedScore);
      console.log("Math Module 1 score saved:", calculatedScore);
    } catch (err) {
      console.error("Failed to save Math Module 1 score:", err);
    }

    // Navigate to next module
    navigate('/math-module-2');
  };

  return (
    <div className="sat-wrapper">
      <div className="sat-header">
        <div className="left-info">
          <h3>Math Module 1</h3>
          <div className="directions">Select the best answer to each question.</div>
        </div>
        <div className="center-timer">
          20:00 <button className="hide-btn">Hide</button>
        </div>
        <div className="right-tools">
          <span>Calculator</span>
          <span>Help</span>
        </div>
      </div>

      <div className="progress-line" />

      <div className="question-box">
        <div className="question-top">
          <span className="question-num">Question {currentIndex + 1}</span>
          <span className="mark-review">Mark for Review</span>
        </div>

        <div className="question-text">
          <BlockMath math={currentQuestion.question.replace(/\\\(|\\\)/g, '')} />
        </div>

        <div className="options-list">
          {Object.entries(currentQuestion.options).map(([key, value], idx) => (
            <label key={idx} className="option-button">
              <input
                type="radio"
                name={`q${currentQuestion.id}`}
                value={key}
                checked={selectedOption === key}
                onChange={() => handleOptionChange(key)}
              />
              <span>
                <strong>{key}:</strong>{" "}
                <InlineMath math={value.replace(/\\\(/g, '').replace(/\\\)/g, '')} />
              </span>
            </label>
          ))}
        </div>

        <div className="bottom-controls">
          <div className="question-count">
            {currentIndex + 1} of {questions.length}
          </div>

          <div className="nav-buttons">
            <button className="btn" onClick={handleBack} disabled={currentIndex === 0}>
              Previous
            </button>

            <button
              className="btn"
              onClick={() => {
                if (currentIndex === questions.length - 1) {
                  handleSubmit();
                } else {
                  handleNext();
                }
              }}
            >
              {currentIndex === questions.length - 1 ? "Next Module" : "Next"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MathModule1;
