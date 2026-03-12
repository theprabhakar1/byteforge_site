import React from "react";
import "./AboutPage.css";

function AboutPage() {

  const highlights = [

    "Focused on building smart digital infrastructure for education",

    "Helping schools digitize attendance, academics, and communication",

    "Building secure and scalable platforms for institutions",

    "Connecting students, parents, and teachers through technology",

    "Designed to simplify school management operations",

    "Real-time transparency for parents and institutions",

    "Modern software solutions tailored for education systems",

    "Built with scalability for institutions with thousands of students",

    "Combining automation with user-friendly digital tools",

    "Creating future-ready education technology platforms"

  ];

  return (

    <div className="about-container">

      <h1>About ByteForge</h1>

      <p className="about-description">

        ByteForge is a technology company focused on transforming how educational
        institutions manage their operations. Our platform provides modern
        digital tools that connect students, parents, teachers, and administrators
        in a single ecosystem.

        Our mission is to simplify academic management through automation,
        transparency, and secure digital systems.

      </p>


      <h2>What We Do</h2>

      <div className="highlight-grid">

        {highlights.map((item, index) => (

          <div key={index} className="highlight-card">

            <span className="highlight-number">{index + 1}</span>

            <p>{item}</p>

          </div>

        ))}

      </div>

    </div>

  );
}

export default AboutPage;