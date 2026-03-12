import React from "react";
import "./ContactPage.css";

function ContactPage() {

  const contactInfo = [
    "Phone: +91 7541925841",
    "Email: byteforge21@gmail.com",
    "Support available for educational institutions",
    "Technology solutions designed for schools",
    "Secure and scalable platforms"
  ];

  return (
    <div className="contact-container">

      <h1>Contact ByteForge</h1>

      <div className="contact-grid">

        {contactInfo.map((item, index) => (
          <div key={index} className="contact-card">
            <span className="contact-number">{index + 1}</span>
            <p>{item}</p>
          </div>
        ))}

      </div>


      {/* Founder Section */}

      <div className="founder-section">

        <h2>Founder & CEO</h2>

        <div className="founder-card">

          <div className="founder-image">
            <img
              src="/profile.jpg"
              alt="Founder"
            />
          </div>

          <div className="founder-info">

            <h3>Atul Kumar Prabhakar</h3>

            <p className="role">Founder & CEO – ByteForge</p>

            <p>
              Atul Kumar Prabhakar is the Founder and CEO of ByteForge and a Computer Science and Engineering student at VIT University.
He is passionate about building software and digital tools for education.
His goal is to create simple mobile apps and websites that help schools manage attendance, exams, and communication.
Through ByteForge, he wants to build special digital infrastructure for schools.
His vision is to make technology affordable so even small schools with around 50 students can easily use it.

            </p>

            <p>
         
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ContactPage;