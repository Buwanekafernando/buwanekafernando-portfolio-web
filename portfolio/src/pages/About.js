import React from 'react';
import Section from '../components/Section';
import '../styles/About.css';

const About = () => {
  return (
    <Section id="about" className="about-section">
      <div className="section-head">
        <h2 className="section-title">About <span className="text-gradient">Me</span></h2>
        <div className="underline"></div>
      </div>
      
      <div className="about-grid">
        <div className="about-text">
          <p>
            I'm Buwaneka Fernando, a final-year <strong>Data Science undergraduate</strong> and
            <strong> Data & AI intern</strong> with practical experience in data engineering, artificial
            intelligence, machine learning, cloud platforms, and full-stack application development.
          </p>
          <p>
            I have contributed to enterprise analytics dashboards, Data Lakehouse initiatives, AI-powered
            applications, and the AI Alter Ego experience launched at TEDxColombo 2026. My project work
            includes agentic AI, NLP, business intelligence, and data warehouse solutions.
          </p>
          <p>
            My goal is to build scalable AI and data products that transform complex information into
            useful decisions, automated workflows, and measurable business value.
          </p>
          
          <div className="about-stats">
            <div className="stat-item">
              <span className="stat-num">2</span>
              <span className="stat-label">Industry Internships</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">9+</span>
              <span className="stat-label">Projects Showcased</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">20+</span>
              <span className="stat-label">Courses & Credentials</span>
            </div>
          </div>
        </div>
        
        <div className="about-info">
          <div className="info-card">
            <h3>Quick Facts</h3>
            <ul>
              <li><strong>Based in:</strong> Panadura, Sri Lanka</li>
              <li><strong>Email:</strong> fernandobuwaneka@gmail.com</li>
              <li><strong>Degree:</strong> BSc (Hons) in IT, specializing in Data Science</li>
              <li><strong>Focus:</strong> Data Engineering, AI/ML, and Cloud Development</li>
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;
