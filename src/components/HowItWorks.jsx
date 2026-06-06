import React from 'react';
import { motion } from 'framer-motion';
import { FaMobileAlt, FaMapMarkerAlt, FaDumbbell } from 'react-icons/fa';
import './HowItWorks.css';

const HowItWorks = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.2 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const steps = [
    {
      id: 1,
      icon: <FaMobileAlt />,
      title: "1. Sign Up",
      description: "Download the App and create an account for free."
    },
    {
      id: 2,
      icon: <FaMapMarkerAlt />,
      title: "2. Find a Pod",
      description: "Locate the nearest Pod, check availability and book your session."
    },
    {
      id: 3,
      icon: <FaDumbbell />,
      title: "3. Just Get Started",
      description: "Head down to your Pod, unlock the door via the app and enjoy your workout!"
    }
  ];

  return (
    <section className="how-it-works section-padding">
      <div className="container">
        <motion.div 
          className="hiw-header"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2>Booking a Gym Has <span className="highlight">Never Been This Easy.</span></h2>
          <p>Get started in just 3 simple steps.</p>
        </motion.div>

        <motion.div 
          className="hiw-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {steps.map((step) => (
            <motion.div key={step.id} className="hiw-card" variants={cardVariants}>
              <div className="icon-container">
                {step.icon}
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="hiw-cta"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <button className="btn">DOWNLOAD APP NOW</button>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
