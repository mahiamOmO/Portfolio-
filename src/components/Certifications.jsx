import React from 'react';
import { certifications } from '../data/content';
import './Certifications.css';

const Certifications = () => {
  return (
    <section className="certifications" id="certifications">
      <div className="container">
        <h2 className="section-title">Certifications</h2>

        <div className="certifications-grid">
          {certifications.map((cert) => (
            <div key={cert.id} className="certification-card">
              <div className="cert-image">
                <img src={cert.image} alt={cert.title} />
                <div className="cert-overlay">
                  <a href={cert.link} target="_blank" rel="noopener noreferrer" className="verify-btn">
                    Verify Certificate
                  </a>
                </div>
              </div>
              <div className="cert-content">
                <h3>{cert.title}</h3>
                <p className="cert-issuer">🏛️ {cert.issuer}</p>
                <p className="cert-date">📅 {cert.date}</p>
                <p className="cert-id">🔑 {cert.credentialId}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
