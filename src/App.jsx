import { useState, useEffect } from "react";
import "./index.css";
import qBank from "./components/QuestionBank";

export default function App() {
  const questions = qBank;

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [timer, setTimer] = useState(10);
  const [quizEnd, setQuizEnd] = useState(false);

  useEffect(() => {
    if (!isLoggedIn || quizEnd) return;

    if (timer === 0) {
      handleNext();
      return;
    }

    const interval = setInterval(() => {
      setTimer((t) => t - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer, current, isLoggedIn, quizEnd]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "admin" && password === "1234") {
      setIsLoggedIn(true);
    } else {
      alert("Invalid Credentials");
    }
  };

  const handleOption = (opt) => {
    if (showAnswer) return;

    setSelected(opt);
    setShowAnswer(true);

    if (opt === questions[current].answer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    setSelected("");
    setShowAnswer(false);
    setTimer(10);

    if (current + 1 < questions.length) {
      setCurrent((prev) => prev + 1);
    } else {
      setQuizEnd(true);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setScore(0);
    setSelected("");
    setShowAnswer(false);
    setTimer(10);
    setQuizEnd(false);
  };

  if (!isLoggedIn) {
    return (
      <div className="login-container">
        <form className="login-box" onSubmit={handleLogin}>
          <h2>Welcome Back</h2>
          <p style={{ opacity: 0.7 }}>Login to start quiz</p>

          <input
            type="text"
            placeholder="Username"
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Enter Quiz</button>
        </form>
      </div>
    );
  }

  if (quizEnd) {
    return (
      <div className="result">
        <div className="result-card">
          <div className="result-icon">
            {score >= questions.length / 2 ? "🎉" : "😢"}
          </div>

          <h2>
            {score >= questions.length / 2
              ? "Great Job!"
              : "Keep Practicing"}
          </h2>

          <p className="result-sub">
            You scored {score} out of {questions.length}
          </p>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${(score / questions.length) * 100}%` }}
            ></div>
          </div>

          <div className="score-box">
            <div className="correct">
              <h3>{score}</h3>
              <p>Correct</p>
            </div>
            <div className="total">
              <h3>{questions.length}</h3>
              <p>Total</p>
            </div>
            <div className="wrong">
              <h3>{questions.length - score}</h3>
              <p>Wrong</p>
            </div>
          </div>

          <button onClick={handleRestart}>Play Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="card">
        <div className="top">
          <div className="badge dark">
            {current + 1}/{questions.length}
          </div>
          <div className="badge orange">{timer}s</div>
        </div>

        <h2>Question {current + 1}</h2>

        <p className="question">{questions[current].question}</p>

        <div className="options">
          {questions[current].options.map((opt, i) => (
            <div
              key={i}
              className={`option ${
                showAnswer && opt === questions[current].answer
                  ? "correct"
                  : ""
              } ${
                showAnswer &&
                opt === selected &&
                opt !== questions[current].answer
                  ? "wrong"
                  : ""
              }`}
              onClick={() => handleOption(opt)}
            >
              {opt}
            </div>
          ))}
        </div>

        <button className="next" onClick={handleNext}>
          Next
        </button>
      </div>
    </div>
  );
}