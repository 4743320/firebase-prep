import React from "react";
import { BlockMath } from "react-katex";
import "./SatMathPractice.css"; // custom css

const SatMathPractice = () => {
  return (
    <div className="sat-container">
      {/* Header */}
      <div className="sat-header">
        <div>
          <h2>Section 2, Module 1: Math</h2>
          <p className="subtitle">Directions</p>
        </div>
        <div className="header-right">
          <span className="timer">34:09</span>
          <button className="sat-btn">Calculator</button>
          <button className="sat-btn">Reference</button>
          <button className="sat-btn">More</button>
        </div>
      </div>

      {/* Main content */}
      <div className="sat-main">
        {/* Left Column */}
        <div className="sat-left">
          <h3>Student-produced response directions</h3>
          <ul>
            <li>Enter only <b>one correct answer</b>, even if there are multiple correct answers.</li>
            <li>You can enter up to 5 characters for a positive answer and up to 6 characters for a negative answer (including negative sign).</li>
            <li>If your answer is a fraction but it doesn’t fit, enter the decimal equivalent instead.</li>
            <li>If your answer is a decimal but it doesn’t fit, round it to 4 digits.</li>
            <li>If your answer is a mixed number (such as 5 1/2), enter it as an improper fraction (11/2) or decimal (5.5).</li>
            <li>Don’t enter symbols such as percent sign, comma, or dollar sign.</li>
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
                <td>3.5<br/>3.50<br/>7/2</td>
                <td>31/2<br/>3 1/2</td>
              </tr>
              <tr>
                <td>2/3</td>
                <td>2/3<br/>.6666<br/>.6667<br/>.666</td>
                <td>.66<br/>.67<br/>.667</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Right Column */}
        <div className="sat-right">
          <div className="question-box">
            <p className="question-num">Question 4</p>
            <p>For the function <i>f</i>, if</p>
            <BlockMath math="f(5x - 4) = 2x^2 - x + 3" />
            <p>for all values of <i>x</i>, what is the value of <i>f(11)</i>?</p>

            {/* Answer input */}
            <label className="answer-label">Your answer</label>
            <input type="text" className="answer-input" placeholder="Enter answer" />
            <p className="answer-preview">Answer Preview:</p>
          </div>

          {/* Navigation */}
          <div className="nav-buttons">
            <button className="sat-btn">Back</button>
            <button className="sat-btn next-btn">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SatMathPractice;
