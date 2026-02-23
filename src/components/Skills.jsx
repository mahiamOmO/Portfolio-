import React, { useState } from 'react';
import { skills } from '../data/content';
import './Skills.css';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('fullstack');

  const categories = [
    { id: 'fullstack', label: 'Full-Stack Development', icon: '💻' },
    { id: 'aiAutomation', label: 'AI & Automation', icon: '🤖' },
    { id: 'tools', label: 'Tools & Technologies', icon: '🛠️' }
  ];

  return (
    <section className="skills" id="skills">
      <div className="container">
        <h2 className="section-title">Skills & Expertise</h2>

        <div className="skills-categories">
          {categories.map((category) => (
            <button
              key={category.id}
              className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              <span className="category-icon">{category.icon}</span>
              <span>{category.label}</span>
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {skills[activeCategory]?.map((skill, index) => (
            <div 
              key={index} 
              className="skill-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="skill-header">
                <span className="skill-icon">{skill.icon}</span>
                <span className="skill-name">{skill.name}</span>
              </div>
              <div className="skill-progress">
                <div 
                  className="skill-progress-bar"
                  style={{ width: `${skill.level}%` }}
                >
                  <span className="skill-level">{skill.level}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
