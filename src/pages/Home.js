import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCalculator, FaChartLine, FaShieldAlt, FaRocket, FaArrowRight } from 'react-icons/fa';

const Home = () => {
  const features = [
    {
      icon: <FaCalculator />,
      title: 'Easy Calculation',
      description: 'Automatically calculate percentages and grades with our smart calculator'
    },
    {
      icon: <FaChartLine />,
      title: 'Track Progress',
      description: 'View and analyze student performance over time'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Secure Storage',
      description: 'All data is stored safely in your browser'
    },
    {
      icon: <FaRocket />,
      title: 'Fast & Efficient',
      description: 'Quickly add and access student results'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="home-page"
    >
      <section className="hero-section">
        <div className="hero-content">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="hero-title"
          >
            Student Result <span className="highlight">Calculator</span>
          </motion.h1>
          
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="hero-subtitle"
          >
            Simplify result management with our powerful and intuitive tool
          </motion.p>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="hero-buttons"
          >
            <Link to="/add-result" className="btn-primary">
              Get Started <FaArrowRight />
            </Link>
            <Link to="/view-results" className="btn-secondary">
              View Results
            </Link>
          </motion.div>
        </div>
        
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="hero-image"
        >
          <div className="floating-card">
            <div className="stats-preview">
              <div className="stat-item">
                <span className="stat-value">95%</span>
                <span className="stat-label">Average</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">A+</span>
                <span className="stat-label">Top Grade</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="features-section">
        <motion.h2
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="section-title"
        >
          Why Choose Our <span className="highlight">Calculator?</span>
        </motion.h2>

        <div className="features-grid">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="feature-card"
              whileHover={{ y: -10 }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          className="cta-content"
        >
          <h2 className="cta-title">Ready to get started?</h2>
          <p className="cta-text">
            Add your first student result now and experience the ease of result management
          </p>
          <Link to="/add-result" className="btn-primary btn-large">
            Add New Result <FaArrowRight />
          </Link>
        </motion.div>
      </section>
    </motion.div>
  );
};

export default Home;