import React from "react";
import "./LaunchPage.css";

function LaunchPage() {

  const features = [

    "Separate mobile applications for students and parents",

    "Parents can track daily attendance of their child",

    "Real-time notification system for attendance updates",

    "Student leave request system with parent approval",

    "Digital quiz system for teachers",

    "Protected quiz environment to prevent cheating",

    "Teachers can upload and manage student marks",

    "Academic performance tracking for every student",

    "Easy communication between parents and teachers",

    "Secure login system for students and parents",

    "Dashboard for teachers to manage student data",

    "Digital record management for academic activities"

  ];

  return (

    <div className="launch-container">

      <h1>Launch Plan</h1>

      <h3>Starting from ₹2500</h3>

      <p className="description">
        The Launch Plan is designed for schools and educational institutes
        that want to digitize their academic management system. It connects
        students, parents, and teachers through a modern mobile platform.
      </p>

      <div className="feature-grid">

        {features.map((feature, index) => (

          <div key={index} className="feature-card">

            <span className="feature-number">{index + 1}</span>

            <p>{feature}</p>

          </div>

        ))}

      </div>

    </div>

  );
}

export default LaunchPage;