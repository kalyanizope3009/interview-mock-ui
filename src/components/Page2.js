import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaSpinner } from 'react-icons/fa';

function Page2({ questions, answers, setAnswers, evaluations, setEvaluations, setTotalScore }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmitAnswer = () => {
    if (!answer.trim()) {
      setError('Please provide an answer');
      return;
    }
    setIsLoading(true);
    // Mock API: Save answer and evaluation (replace with axios POST /answer_question later)
    setTimeout(() => {
      const mockEvaluation = {
        score: Math.floor(Math.random() * 3) + 7,
        feedback: 'Good answer, but include more details.'
      };
      setEvaluations({
        ...evaluations,
        [questions[currentQuestionIndex]?.id]: mockEvaluation
      });
      setAnswers({ ...answers, [questions[currentQuestionIndex]?.id]: answer });
      setAnswer('');

      if (currentQuestionIndex + 1 < questions.length) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        const total = Object.values(evaluations).reduce(
          (sum, evaluation) => sum + (evaluation.score || 0),
          mockEvaluation.score
        ) / (Object.keys(evaluations).length + 1);
        setTotalScore(total);
        navigate('/results');
      }
      setIsLoading(false);
    }, 1000); // Simulate API delay
  };

  if (questions.length === 0) {
    return (
      <>
        {/* Navigation */}
        <nav className="main-nav">
          <div className="nav-container">
            <Link to="/" className="nav-logo">
              <img src="/assets/logo.png" alt="Ace Interview" />
            </Link>
            
            <div className="nav-links">
              <Link to="/" className="nav-link">Home</Link>
              <Link to="/start" className="nav-link">Start Practice</Link>
              <div className="nav-dropdown">
                <span className="nav-link dropdown-trigger">Interview Types ▼</span>
                <div className="dropdown-content">
                  <Link to="/" onClick={() => {}}>All Interviews</Link>
                  <Link to="/" onClick={() => {}}>HR Interviews</Link>
                  <Link to="/" onClick={() => {}}>Behavioral</Link>
                  <Link to="/" onClick={() => {}}>Technical</Link>
                  <Link to="/" onClick={() => {}}>Coding</Link>
                </div>
              </div>
            </div>
          </div>
        </nav>

        <motion.div
          className="page-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <p className="error">No questions available. Please go back and submit details.</p>
        </motion.div>
      </>
    );
  }

  return (
    <>
      {/* Navigation */}
      <nav className="main-nav">
        <div className="nav-container">
          <Link to="/" className="nav-logo">
            <img src="/assets/logo.png" alt="Ace Interview" />
          </Link>
          
          <div className="nav-links">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/start" className="nav-link">Start Practice</Link>
            <div className="nav-dropdown">
              <span className="nav-link dropdown-trigger">Interview Types ▼</span>
              <div className="dropdown-content">
                <Link to="/" onClick={() => {}}>All Interviews</Link>
                <Link to="/" onClick={() => {}}>HR Interviews</Link>
                <Link to="/" onClick={() => {}}>Behavioral</Link>
                <Link to="/" onClick={() => {}}>Technical</Link>
                <Link to="/" onClick={() => {}}>Coding</Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <motion.div
        className="page-container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
      >
        <h1>Hi again! Ready to answer questions?</h1>
        <div className="progress-bar">
          <div
            className="progress-bar-fill"
            style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
          ></div>
        </div>
        <p>Question {currentQuestionIndex + 1} of {questions.length}:</p>
        <div className="question-info">
          <span className="question-type">{questions[currentQuestionIndex]?.question_type?.toUpperCase()}</span>
        </div>
        <p className="question">{questions[currentQuestionIndex]?.question_text}</p>
        
        <textarea
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Type your answer here..."
          rows="6"
        />
        {error && <p className="error">{error}</p>}
        <button onClick={handleSubmitAnswer} disabled={isLoading}>
          {isLoading ? <FaSpinner className="spinner" /> : 'Submit Answer'}
        </button>
      </motion.div>
    </>
  );
}

export default Page2;