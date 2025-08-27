import React, { useState } from 'react';
import './SatMath.css';
import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import questions from '../data/math_questions.json';
import { useNavigate } from 'react-router-dom';

const SatMath = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answers, setAnswers] = useState({});
  const navigate = useNavigate();

  const currentQuestion = questions[currentIndex];

  const handleOptionChange = (e) => {
    setSelectedOption(e.target.value);
  };

  const saveAnswer = () => {
    setAnswers(prev => ({
      ...prev,
      [currentIndex]: selectedOption
    }));
  };

  const goToNext = () => {
    saveAnswer();
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(answers[currentIndex + 1] || null);
    }
  };

  const goToPrev = () => {
    saveAnswer();
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setSelectedOption(answers[currentIndex - 1] || null);
    }
  };

  const handleSubmitTest = () => {
    saveAnswer();

    let calculatedScore = 0;
    questions.forEach((q, index) => {
      if (answers[index] === q.answer) {
        calculatedScore++;
      }
    });

    navigate('/score', { 
      state: { score: calculatedScore, total: questions.length } 
    });
  };

  return (
    <div className="sat-wrapper">
      <div className="sat-header">
        <div className="left-info">
          <h3>Math Test</h3>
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
                name={`question-${currentIndex}`}
                value={key}
                checked={selectedOption === key}
                onChange={handleOptionChange}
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
            <button className="btn" onClick={goToPrev} disabled={currentIndex === 0}>
              Previous
            </button>

            <button
              className="btn"
              onClick={() => {
                if (currentIndex === questions.length - 1) {
                  handleSubmitTest();
                } else {
                  goToNext();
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

export default SatMath;
