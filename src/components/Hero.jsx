import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { type: 'spring', stiffness: 50, damping: 10 }
    }
  };

  return (
    <div className="hero-container">
      <div className="hero-overlay"></div>
      <motion.div 
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 variants={itemVariants} className="hero-title">
          YOUR <span className="highlight">GYM.</span> <br />
          YOUR <span className="highlight">RULES.</span>
        </motion.h1>
        <motion.p variants={itemVariants} className="hero-subtitle">
          From solo to shared, your perfect Pod awaits. Train Your Way. Anywhere.
        </motion.p>
        <motion.div variants={itemVariants} className="hero-btns">
          <button className="btn btn-primary hero-btn">BOOK A POD</button>
          <button className="btn btn-outline hero-btn">JUST GET STARTED</button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Hero;
