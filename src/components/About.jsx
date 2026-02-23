import React from 'react';
import { personalInfo, experience } from '../data/content';
import './About.css';

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-content">
          <div className="about-text">
            <p className="about-bio">{personalInfo.bio}</p>
            
            <div className="about-info">
              <div className="info-item">
                <span className="info-icon">📍</span>
                <div>
                  <span className="info-label">Location</span>
                  <span className="info-value">{personalInfo.location}</span>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">📧</span>
                <div>
                  <span className="info-label">Email</span>
                  <span className="info-value">{personalInfo.email}</span>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">💼</span>
                <div>
                  <span className="info-label">Status</span>
                  <span className="info-value">Available for opportunities</span>
                </div>
              </div>
            </div>
          </div>

          <div className="experience-timeline">
            <h3 className="timeline-title">Experience</h3>
            {experience.map((exp) => (
              <div key={exp.id} className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <span className="timeline-badge">{exp.type}</span>
                  <h4>{exp.title}</h4>
                  <p className="timeline-company">{exp.company}</p>
                  <p className="timeline-duration">{exp.duration}</p>
                  <p className="timeline-description">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
