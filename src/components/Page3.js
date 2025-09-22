import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Confetti from 'react-confetti';

function Page3({ evaluations, totalScore }) {
  const navigate = useNavigate();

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

      <div className="results-container">
        {totalScore > 8 && <Confetti />}
        
        <motion.div
          className="results-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
        >
          <div className="results-header">
            <h1>Interview Results</h1>
          </div>

          {Object.keys(evaluations).length === 0 ? (
            <p className="error">No evaluations available.</p>
          ) : (
            <>
              {/* Total Score Display */}
              <motion.div 
                className="total-score"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <h2>
                  Total Score: {totalScore ? totalScore.toFixed(1) : 'N/A'} / 10
                </h2>
              </motion.div>

              {/* Individual Evaluations */}
              <div className="evaluations-list">
                {Object.entries(evaluations).map(([question, evaluation], index) => (
                  <motion.div
                    key={index}
                    className="evaluation-item"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 + 0.4 }}
                  >
                    <strong>Question:</strong> {question}<br />
                    <strong>Score:</strong> {evaluation.score}/10<br />
                    <strong>Feedback:</strong> {evaluation.feedback}
                  </motion.div>
                ))}
              </div>
            </>
          )}

          <motion.button 
            onClick={() => navigate('/')} 
            className="nav-button primary"
            style={{
              margin: '2rem auto 0',
              display: 'block',
              maxWidth: '300px'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Start New Interview
          </motion.button>
        </motion.div>
      </div>
    </>
  );
}

export default Page3;