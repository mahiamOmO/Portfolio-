import React from 'react';
import { competitions } from '../data/content';
import './Competitions.css';

const Competitions = () => {
  return (
    <section className="competitions" id="competitions">
      <div className="container">
        <h2 className="section-title">Competitions & Achievements</h2>

        <div className="competitions-grid">
          {competitions.map((comp) => (
            <div key={comp.id} className="competition-card">
              <div className="competition-icon">{comp.icon}</div>
              <div className="competition-content">
                <h3>{comp.title}</h3>
                <p className="competition-position">{comp.position}</p>
                <p className="competition-org">{comp.organization} • {comp.date}</p>
                <p className="competition-description">{comp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Competitions;
