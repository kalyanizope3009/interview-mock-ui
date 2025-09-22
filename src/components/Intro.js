import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

function Intro({ interviewType }) {
  const navigate = useNavigate();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  
  const quotes = [
    '"Success is not final, failure is not fatal: It is the courage to continue that counts." — Winston Churchill',
    '"The only way to do great work is to love what you do." — Steve Jobs',
    '"Believe you can and you are halfway there." — Theodore Roosevelt',
    '"Innovation distinguishes between a leader and a follower." — Steve Jobs',
    '"The future belongs to those who believe in the beauty of their dreams." — Eleanor Roosevelt',
    '"Your limitation—it\'s only your imagination." — Unknown',
    '"Great things never come from comfort zones." — Neil Strauss',
    '"Dream it. Wish it. Do it." — Unknown'
  ];

  const whyBestFeatures = [
    {
      icon: "🚀",
      title: "AI-Powered Questions",
      description: "Advanced AI generates industry-specific questions tailored to your role and experience level."
    },
    {
      icon: "📊",
      title: "Real-Time Feedback",
      description: "Get instant, detailed feedback on your answers with scoring and improvement suggestions."
    },
    {
      icon: "🎯",
      title: "Personalized Experience",
      description: "Upload your resume for customized questions that match your background perfectly."
    },
    {
      icon: "💡",
      title: "Multi-Format Support",
      description: "Practice HR, technical, behavioral, and coding interviews all in one platform."
    }
  ];

  const testimonials = [
    { text: "Landed my dream job after using Ace Interview! The AI feedback was incredibly detailed.", author: "Sarah M.", role: "Software Engineer" },
    { text: "Best interview prep platform I've ever used. The questions felt exactly like real interviews.", author: "Michael T.", role: "Product Manager" },
    { text: "Boosted my confidence tremendously. The practice sessions were game-changing!", author: "Jessica L.", role: "Data Scientist" },
    { text: "Amazing platform! Got offers from 3 companies after practicing here.", author: "David R.", role: "Marketing Director" },
    { text: "The personalized feedback helped me identify and fix my weak points quickly.", author: "Emily C.", role: "UX Designer" }
  ];

  // Auto-change testimonials every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 30000);
    
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const handleTestimonialChange = (direction) => {
    if (direction === 'next') {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    } else {
      setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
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

      <motion.div
        className="intro-container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Hero Section */}
        <section className="hero-section">
          <motion.div 
            className="hero-content"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <h1 className="hero-title">
              Level Up Your <span className="gradient-text">Interview Game</span>
            </h1>
            <p className="hero-subtitle">
              Master any interview with AI-powered practice, personalized feedback, and real-world scenarios
            </p>
            <motion.button
              onClick={() => {
                // Show transition before navigating
                const overlay = document.createElement('div');
                overlay.className = 'entry-transition-overlay';
                overlay.innerHTML = `
                  <div class="entry-transition-content">
                    <div class="entry-transition-text">Let's Start! 🚀</div>
                    <div class="entry-transition-subtext">Get ready to ace your interview</div>
                    <div class="entry-transition-spinner"></div>
                  </div>
                `;
                document.body.appendChild(overlay);
                
                setTimeout(() => {
                  navigate('/start');
                  document.body.removeChild(overlay);
                }, 2000);
              }}
              className="hero-cta"
              whileHover={{ scale: 1.05, boxShadow: "0 15px 35px rgba(59, 130, 246, 0.25)" }}
              whileTap={{ scale: 0.98 }}
            >
              Start Practicing Now
            </motion.button>
          </motion.div>
        </section>

        {/* Why We're The Best - Quadrant Layout */}
        <section className="why-best-section">
          <h2 className="section-title">Why Ace Interview is Your Best Choice</h2>
          <div className="features-grid">
            {whyBestFeatures.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 * index, duration: 0.6 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* How to Use - Map Style */}
        <section className="how-to-section">
          <h2 className="section-title">How to Ace Your Interview Preparation</h2>
          <div className="steps-container">
            <div className="steps-path"></div>
            <div className="steps-row">
              <motion.div 
                className="step-card"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.6 }}
                whileHover={{ y: -10 }}
              >
                <div className="step-number">01</div>
                <div className="step-content">
                  <h3>Enter Your Details</h3>
                  <p>Upload your resume and paste the job description. Our AI will analyze both to create personalized questions.</p>
                </div>
              </motion.div>

              <motion.div 
                className="step-card"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                whileHover={{ y: -10 }}
              >
                <div className="step-number">02</div>
                <div className="step-content">
                  <h3>Choose Your Focus</h3>
                  <p>Select your industry and interview type to get the most relevant questions for your target role.</p>
                </div>
              </motion.div>

              <motion.div 
                className="step-card"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                whileHover={{ y: -10 }}
              >
                <div className="step-number">03</div>
                <div className="step-content">
                  <h3>Practice & Get Feedback</h3>
                  <p>Answer AI-generated questions and receive instant, detailed feedback with improvement suggestions.</p>
                </div>
              </motion.div>

              <motion.div 
                className="step-card"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                whileHover={{ y: -10 }}
              >
                <div className="step-number">04</div>
                <div className="step-content">
                  <h3>Ace Your Real Interview</h3>
                  <p>Walk into your interview with confidence, armed with practice and skills to impress any interviewer.</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Testimonials - Single Box with Navigation */}
        <section className="testimonials-section">
          <h2 className="section-title">What Our Users Say</h2>
          <div className="testimonials-container">
            <motion.div
              className="testimonial-display"
              key={currentTestimonial}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <p className="testimonial-text">"{testimonials[currentTestimonial].text}"</p>
              <div className="testimonial-author">
                <strong>{testimonials[currentTestimonial].author}</strong>
                <span>{testimonials[currentTestimonial].role}</span>
              </div>
            </motion.div>
            
            <div className="testimonial-nav">
              <button 
                className="nav-arrow" 
                onClick={() => handleTestimonialChange('prev')}
                disabled={currentTestimonial === 0}
              >
                ←
              </button>
              
              <div className="testimonial-dots">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    className={`dot ${index === currentTestimonial ? 'active' : ''}`}
                    onClick={() => setCurrentTestimonial(index)}
                  />
                ))}
              </div>
              
              <button 
                className="nav-arrow" 
                onClick={() => handleTestimonialChange('next')}
                disabled={currentTestimonial === testimonials.length - 1}
              >
                →
              </button>
            </div>
          </div>
        </section>

        {/* Motivational Quotes - Slower Speed */}
        <section className="quotes-section">
          <h2 className="section-title">Get Motivated</h2>
          <div className="quotes-container">
            <div className="quotes-scroll">
              {[...quotes, ...quotes].map((quote, index) => (
                <div key={index} className="quote-card">
                  <p>{quote}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="final-cta-section">
          <motion.div 
            className="cta-content"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <h2>Ready to Transform Your Interview Skills?</h2>
            <p>Join thousands of successful candidates who aced their interviews with our platform</p>
            <motion.button
              onClick={() => {
                // Show transition before navigating
                const overlay = document.createElement('div');
                overlay.className = 'entry-transition-overlay';
                overlay.innerHTML = `
                  <div class="entry-transition-content">
                    <div class="entry-transition-text">Let's Start! 🚀</div>
                    <div class="entry-transition-subtext">Get ready to ace your interview</div>
                    <div class="entry-transition-spinner"></div>
                  </div>
                `;
                document.body.appendChild(overlay);
                
                setTimeout(() => {
                  navigate('/start');
                  document.body.removeChild(overlay);
                }, 2000);
              }}
              className="final-cta-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Begin Your Journey
            </motion.button>
          </motion.div>
        </section>
      </motion.div>
    </>
  );
}

export default Intro;