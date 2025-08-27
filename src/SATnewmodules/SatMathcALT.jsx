import React, { useState } from "react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import questions from "../data/math_module1.json";
import "./SatMathTest.css";
import "./SatMathPractice.css";

const SatMathController = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selectedOption, setSelectedOption] = useState(null);

  const currentQuestion = questions[currentIndex];
  const isMultipleChoice =
    currentQuestion.options && Object.keys(currentQuestion.options).length > 0;

  const handleOptionChange = (e) => {
    setSelectedOption(e.target.value);
  };

  const saveAnswer = (value) => {
    setAnswers((prev) => ({
      ...prev,
      [currentIndex]: value,
    }));
  };

  const goToNext = () => {
    if (isMultipleChoice) saveAnswer(selectedOption);
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(answers[currentIndex + 1] || null);
    }
  };

  const goToPrev = () => {
    if (isMultipleChoice) saveAnswer(selectedOption);
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setSelectedOption(answers[currentIndex - 1] || null);
    }
  };

  // ✅ UI 1: Multiple Choice
  const renderMultipleChoice = () => (
    <div className="sat-wrapper full-width">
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

      <div className="question-box">
        <div className="question-top">
          <span className="question-num">Question {currentIndex + 1}</span>
        </div>

        {/* ✅ Image Placeholder above MCQ */}
        <div className="image-box">
          <img src="https://via.placeholder.com/300x150" alt="Question visual" />
        </div>

        <div className="question-text">
          <BlockMath math={currentQuestion.question.replace(/\\\(|\\\)/g, "")} />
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
                <InlineMath math={value.replace(/\\\(|\\\)/g, "")} />
              </span>
            </label>
          ))}
        </div>

        <div className="bottom-controls">
          <button
            className="btn"
            onClick={goToPrev}
            disabled={currentIndex === 0}
          >
            Previous
          </button>
          <button className="btn" onClick={goToNext}>
            {currentIndex === questions.length - 1 ? "Submit" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );

  // ✅ UI 2: Student-produced response
  const renderStudentResponse = () => (
    <div className="sat-container">
      <div className="sat-header">
        <div>
          <h2>Section 2, Module 1: Math</h2>
          <p className="subtitle">Directions</p>
        </div>

        <div className="center-timer">
          20:00 <button className="hide-btn">Hide</button>
        </div>
        <div className="right-tools">
          <span>Calculator</span>
          <span>Help</span>
        </div>
      </div>

      {/* Main content */}
      <div className="sat-main">
        {/* ✅ Left Column (directions + examples) */}
        <div className="sat-left">
          <h3>Student-produced response directions</h3>
          <ul>
            <li>
              Enter only <b>one correct answer</b>, even if there are multiple
              correct answers.
            </li>
            <li>
              You can enter up to 5 characters for a positive answer and up to 6
              characters for a negative answer (including negative sign).
            </li>
            <li>
              If your answer is a fraction but it doesn’t fit, enter the decimal
              equivalent instead.
            </li>
            <li>
              If your answer is a decimal but it doesn’t fit, round it to 4
              digits.
            </li>
            <li>
              If your answer is a mixed number (such as 5 1/2), enter it as an
              improper fraction (11/2) or decimal (5.5).
            </li>
            <li>
              Don’t enter symbols such as percent sign, comma, or dollar sign.
            </li>
          </ul>

          {/* Examples table */}
          <h4 className="mt-2">Examples</h4>
          <table className="examples-table">
            <thead>
              <tr>
                <th>Answer</th>
                <th>Acceptable answers</th>
                <th>Unacceptable answers (no credit)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>3.5</td>
                <td>
                  3.5<br />
                  3.50<br />
                  7/2
                </td>
                <td>
                  31/2<br />
                  3 1/2
                </td>
              </tr>
              <tr>
                <td>2/3</td>
                <td>
                  2/3<br />
                  .6666<br />
                  .6667<br />
                  .666
                </td>
                <td>
                  .66<br />
                  .67<br />
                  .667
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ✅ Right Column (question + input) */}
        <div className="sat-right">
          <div className="question-box">
            <span className="question-num">Question {currentIndex + 1}</span>
            <BlockMath
              math={currentQuestion.question.replace(/\\\(|\\\)/g, "")}
            />

            {/* ✅ Image Placeholder above Input */}
            <div className="image-box">
              <img
                src="https://via.placeholder.com/250x120"
                alt="Question visual"
              />
            </div>

            <label className="answer-label">Your answer</label>
            <input
              type="text"
              className="answer-input"
              placeholder="Enter answer"
              value={answers[currentIndex] || ""}
              onChange={(e) => saveAnswer(e.target.value)}
            />
          </div>

          <div className="nav-buttons">
            <button
              className="sat-btn"
              onClick={goToPrev}
              disabled={currentIndex === 0}
            >
              Back
            </button>
            <button className="sat-btn next-btn" onClick={goToNext}>
              {currentIndex === questions.length - 1 ? "Submit" : "Next"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return isMultipleChoice ? renderMultipleChoice() : renderStudentResponse();
};

export default SatMathController;
