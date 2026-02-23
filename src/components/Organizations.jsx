import React from 'react';
import { organizations } from '../data/content';
import './Organizations.css';

const Organizations = () => {
  return (
    <section className="organizations" id="organizations">
      <div className="container">
        <h2 className="section-title">Organizations & Communities</h2>
        <p className="section-subtitle">
          Active member and contributor in various tech communities
        </p>

        <div className="organizations-grid">
          {organizations.map((org, index) => (
            <div 
              key={org.id} 
              className="organization-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="org-image-wrapper">
                <img src={org.image} alt={org.name} />
                <div className="org-icon">{org.icon}</div>
              </div>
              <div className="org-content">
                <h3>{org.name}</h3>
                <div className="org-role-badge">{org.role}</div>
                <p className="org-duration">📅 {org.duration}</p>
                <p className="org-description">{org.description}</p>
                {org.link !== '#' && (
                  <a 
                    href={org.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="org-link"
                  >
                    View Profile
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
                    </svg>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Organizations;
