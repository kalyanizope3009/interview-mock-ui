import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

function Page1({ resumeFile, setResumeFile, jobDescription, setJobDescription, domain, setDomain, generateQuestions, questionsLoading, questionsError, interviewType }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [error, setError] = useState('');
  const [showTransition, setShowTransition] = useState(false);
  const [transitionText, setTransitionText] = useState('');
  const navigate = useNavigate();

  const steps = [
    {
      title: "Select Your Domain",
      subtitle: "Choose the field you're interviewing for",
      emoji: "🎯"
    },
    {
      title: "Upload Your Resume",
      subtitle: "Help us personalize your questions",
      emoji: "📄"
    },
    {
      title: "Job Description",
      subtitle: "Add job details for tailored questions (Optional)",
      emoji: "💼"
    }
  ];

  const domains = [
    "Data Scientist",
    "Data Analyst", 
    "Business Analyst",
    "ML Engineer",
    "Deep Learning Engineer",
    "AI Engineer",
    "Software Engineer",
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "Product Manager",
    "UX/UI Designer",
    "DevOps Engineer",
    "Software AI Engineer",
    "AI Researcher",
    "Other"
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      if (currentStep === 0 && !domain) {
        setError('Please select a domain');
        return;
      }
      if (currentStep === 1 && !resumeFile) {
        setError('Please upload your resume');
        return;
      }
      setError('');
      setCurrentStep(currentStep + 1);
    } else {
      handleBegin();
    }
  };

  // Function to read resume text from file
  const readResumeText = (file) => {
    return new Promise((resolve, reject) => {
      if (!file) {
        resolve('');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        resolve(e.target.result);
      };
      reader.onerror = (e) => {
        reject(e);
      };
      
      if (file.type === 'text/plain') {
        reader.readAsText(file);
      } else if (file.type === 'application/pdf') {
        // For PDF files, we'll just use the filename for now
        // In a real app, you'd use a PDF parsing library
        resolve(`Resume file: ${file.name}`);
      } else {
        resolve(`Resume file: ${file.name}`);
      }
    });
  };

  const handleBegin = async () => {
    if (!domain) {
      setError('Domain is required');
      return;
    }
    
    // Show transition
    setShowTransition(true);
    setTransitionText("Brace Yourself! 💪");
    
    setTimeout(() => {
      setTransitionText("Generating Your Interview Questions... ✨");
    }, 1500);

    setTimeout(() => {
      setTransitionText("Get Ready to Ace This! 🚀");
    }, 3000);

    try {
      // Read resume text
      const resumeText = await readResumeText(resumeFile);
      
      // Map interview type to adapter
      const adapterMap = {
        'HR': 'Hr',
        'Behavioral': 'Behavioral',
        'Technical': 'Technical',
        'Coding': 'Dsa',
        'All': 'Technical' // Default to Technical for 'All'
      };
      
      const adapter = adapterMap[interviewType] || 'Technical';
      
      // Generate questions using the hook
      await generateQuestions({
        domain,
        adapter,
        resumeText,
        jobDescription,
        n: 8
      });
      
      // Navigate to interview after questions are generated
      setTimeout(() => {
        navigate('/interview');
      }, 1000);
      
    } catch (err) {
      console.error('Error generating questions:', err);
      setError('Failed to generate questions. Please try again.');
      setShowTransition(false);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setError('');
    }
  };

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

      <AnimatePresence>
        {showTransition && (
          <motion.div
            className="transition-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="transition-content"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="transition-text">{transitionText}</div>
              <div className="transition-spinner"></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="page1-container">
        <motion.div
          className="page1-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="page1-header">
            <h1>Let's Get You Interview Ready! 🎯</h1>
            <p>Follow these simple steps to create your personalized interview experience</p>
            
            {/* Progress Bar */}
            <div className="progress-container">
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                ></div>
              </div>
              <span className="progress-text">
                Step {currentStep + 1} of {steps.length}
              </span>
            </div>
          </div>

          {/* Step Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              className="step-content"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
            >
              <div className="step-header">
                <div className="step-emoji">{steps[currentStep].emoji}</div>
                <h2>{steps[currentStep].title}</h2>
                <p>{steps[currentStep].subtitle}</p>
              </div>

              <div className="step-body">
                {/* Step 0: Domain Selection */}
                {currentStep === 0 && (
                  <div className="domain-selection">
                    <div className="domain-grid">
                      {domains.map((domainOption) => (
                        <motion.button
                          key={domainOption}
                          className={`domain-card ${domain === domainOption ? 'selected' : ''}`}
                          onClick={() => {
                            setDomain(domainOption);
                            setError('');
                          }}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          {domainOption}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 1: Resume Upload */}
                {currentStep === 1 && (
                  <div className="resume-upload">
                    <div className="upload-area">
                      <div className="upload-icon">📎</div>
                      <div className="upload-text">
                        <h3>Upload Your Resume</h3>
                        <p>PDF or TXT files only</p>
                      </div>
                      <input 
                        type="file" 
                        accept=".pdf,.txt"
                        onChange={(e) => {
                          setResumeFile(e.target.files[0]);
                          setError('');
                        }}
                        className="file-input"
                      />
                      {resumeFile && (
                        <div className="file-selected">
                          ✅ {resumeFile.name}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Step 2: Job Description */}
                {currentStep === 2 && (
                  <div className="job-description">
                    <div className="textarea-container">
                      <label>Job Description (Optional but Recommended)</label>
                      <textarea
                        value={jobDescription}
                        onChange={(e) => setJobDescription(e.target.value)}
                        placeholder="Paste the job description here to get more tailored questions..."
                        rows="8"
                        className="job-textarea"
                      />
                      <div className="textarea-hint">
                        💡 Adding job description helps us create questions specific to the role requirements
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Error Message */}
              {(error || questionsError) && (
                <motion.div
                  className="error-message"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  ⚠️ {error || questionsError}
                </motion.div>
              )}

              {/* Navigation Buttons */}
              <div className="step-navigation">
                {currentStep > 0 && (
                  <button
                    onClick={handleBack}
                    className="nav-button secondary"
                  >
                    ← Back
                  </button>
                )}
                
                <button
                  onClick={handleNext}
                  className="nav-button primary"
                  disabled={(currentStep === 0 && !domain) || questionsLoading}
                >
                  {questionsLoading ? 'Generating Questions...' : 
                   currentStep === steps.length - 1 ? 'Begin Interview 🚀' : 'Next →'}
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </>
  );
}

export default Page1;