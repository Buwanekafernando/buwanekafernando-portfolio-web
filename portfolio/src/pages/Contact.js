import React from 'react';
import Section from '../components/Section';
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt } from 'react-icons/fa';
import '../styles/Contact.css';

const Contact = () => {
  return (
    <Section id="contact">
      <div className="section-head">
        <h2 className="section-title">Get In <span className="text-gradient">Touch</span></h2>
        <div className="underline"></div>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h3>Contact Information</h3>
          <p>I'm open to discussing AI, data engineering, analytics, cloud development, and collaborative project opportunities.</p>

          <div className="contact-details">
            <div className="contact-item">
              <FaEnvelope className="contact-icon" />
              <div>
                <h4>Email</h4>
                <p><a href="mailto:fernandobuwaneka@gmail.com">fernandobuwaneka@gmail.com</a></p>
              </div>
            </div>
            <div className="contact-item">
              <FaLinkedin className="contact-icon" />
              <div>
                <h4>LinkedIn</h4>
                <p><a href="https://www.linkedin.com/in/buwaneka-fernando-848684237" target="_blank" rel="noopener noreferrer">linkedin.com/in/buwaneka-fernando-848684237</a></p>
              </div>
            </div>
            <div className="contact-item">
              <FaGithub className="contact-icon" />
              <div>
                <h4>GitHub</h4>
                <p><a href="https://github.com/Buwanekafernando" target="_blank" rel="noopener noreferrer">github.com/Buwanekafernando</a></p>
              </div>
            </div>
            <div className="contact-item">
              <FaMapMarkerAlt className="contact-icon" />
              <div>
                <h4>Location</h4>
                <p>Panadura, Western Province, Sri Lanka</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form contact-cta">
          <h3>Start a conversation</h3>
          <p>The fastest way to reach me is by email. You can also connect with me on LinkedIn or review my work on GitHub.</p>
          <a className="btn btn-primary w-100" href="mailto:fernandobuwaneka@gmail.com?subject=Portfolio%20Enquiry">Send an Email</a>
        </div>
      </div>
    </Section>
  );
};

export default Contact;
