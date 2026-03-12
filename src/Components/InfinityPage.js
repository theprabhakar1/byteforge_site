import React from "react";
import "./InfinityPage.css";

function InfinityPage() {

  const features = [

    "All features included in the Launch plan",

    "AI based facial recognition attendance system",

    "Automatic attendance marking during class hours",

    "Real time attendance updates for parents and administrators",

    "Custom institution website development",

    "Integration between website and mobile application",

    "Scalable student management system for large institutions",

    "Advanced admin dashboard for institution management",

    "Centralized academic data management system",

    "Secure cloud based storage for institutional data",

    "Automated attendance notifications to parents",

    "Performance analytics and academic insights",

    "Multi role access system for teachers, parents and administrators",

    "Custom modules based on institutional requirements",

    "Future ready architecture for large scale education platforms"

  ];

  return (

    <div className="infinity-container">

      <h1>Accelerate Plan</h1>

      <h3>Starting from ₹15000</h3>

      <p className="description">
        The Accelerate plan is designed for institutions that want advanced
        automation, smart attendance systems and a complete digital ecosystem
        including mobile applications and institutional websites.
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

export default InfinityPage;