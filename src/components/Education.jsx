import React from 'react';
import { education } from '../data/content';
import './Education.css';

const Education = () => {
  return (
    <section className="education" id="education">
      <div className="container">
        <h2 className="section-title">Education</h2>

        <div className="education-content">
          {education.map((edu, index) => (
            <div key={edu.id} className="education-item">
              <div className="education-timeline-dot"></div>
              
              <div className="education-item-content">
                <div className="education-item-header">
                  <div>
                    <h3>{edu.institution}</h3>
                    <p className="education-degree">{edu.degree}</p>
                  </div>
                  <span className="education-duration">{edu.duration}</span>
                </div>
                
                <p className="education-location">📍 {edu.location}</p>
                
                {edu.gpa && (
                  <div className="education-gpa">
                    <span className="gpa-label">GPA:</span>
                    <span className="gpa-value">{edu.gpa}</span>
                  </div>
                )}
                
                <p className="education-description">{edu.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
