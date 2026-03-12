import React from "react";
import "./ByteForgeServices.css";
import { motion } from "framer-motion";

const ByteForgeServices = () => {
  return (
    <div className="services-container">

      <motion.h1
        className="title"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        ByteForge Services
      </motion.h1>

      <motion.p
        className="subtitle"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Smart digital infrastructure for schools and educational institutions
      </motion.p>

      <div className="cards">

        <motion.div
          className="service-card"
          whileHover={{ scale: 1.05 }}
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h2>Launch Plan</h2>
          <h3>Starting from ₹2,500</h3>

          <ul>
            <li>Student & Parent mobile applications</li>
            <li>Daily attendance tracking</li>
            <li>Parent notification system</li>
            <li>Leave request approval system</li>
            <li>Quiz and assessment tools</li>
            <li>Academic marks and records management</li>
          </ul>

        </motion.div>


        <motion.div
          className="service-card premium"
          whileHover={{ scale: 1.05 }}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >

          <h2>Accelerate Plan</h2>
          <h3>Starting from ₹15,000</h3>

          <ul>
            <li>All Launch plan features</li>
            <li>AI based visual attendance system</li>
            <li>Real-time attendance updates</li>
            <li>Institution website development</li>
            <li>Scalable student management</li>
            <li>Custom modules for institutions</li>
          </ul>

        </motion.div>

      </div>

    </div>
  );
};

export default ByteForgeServices;