import React from 'react';
import { Link } from 'react-router-dom';
import displayPicture from '../images/displayPicture.jpg';
import { profile, skills, experiences, education } from '../data/profile';
import '../App.css';

const ScrollPortfolio = () => {
  return (
    <div>
      {/* Hero Section */}
      <section id="home" className="scroll-section hero-section">
        <div className="container">
          <div className="home-grid">
            <div className="home-image">
              <img src={displayPicture} alt={profile.name} />
            </div>
            <div className="home-content">
              <h1>Hi! I'm {profile.name}.</h1>
              <p className="home-role">{profile.title}</p>
              <p className="home-tagline">{profile.tagline}</p>
              <div className="home-links">
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
                <a href={`mailto:${profile.email}`}>Email</a>
                <a href={profile.spotify} target="_blank" rel="noopener noreferrer">
                  Spotify
                </a>
                <Link to="/resume">Resume</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="scroll-section">
        <div className="container">
          <h2>Experience</h2>
          <p className="section-intro">
            <strong>Skills:</strong> {skills.languages} • AWS ({skills.aws}) •{' '}
            {skills.technologies}
          </p>

          {experiences.map((exp) => (
            <div key={`${exp.organization}-${exp.shortDate}`} className="experience-card">
              <div className="card-header">
                <p className="designation">{exp.role}</p>
                <p className="date">
                  {exp.shortDate} | {exp.location}
                </p>
              </div>
              <a
                href={exp.url}
                className="organization"
                target="_blank"
                rel="noopener noreferrer"
              >
                {exp.organization}
              </a>
              <ul>
                {exp.subRoles &&
                  exp.subRoles.map((sub) => (
                    <li key={sub.team}>
                      <strong>{sub.team}</strong> ({sub.shortPeriod}): {sub.summary}
                    </li>
                  ))}
                {exp.portfolioHighlight && (
                  <li>
                    {exp.portfolioHighlight.prefix}
                    <a
                      href={exp.portfolioHighlight.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {exp.portfolioHighlight.linkText}
                    </a>
                    {exp.portfolioHighlight.suffix}
                  </li>
                )}
                {!exp.portfolioHighlight &&
                  exp.bullets &&
                  exp.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                <li>Technologies: {exp.technologies}</li>
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="scroll-section">
        <div className="container">
          <h2>Education</h2>
          <p className="section-intro">
            Building a foundation from computer science fundamentals to engineering management -
            combining deep technical expertise with strategic leadership skills to grow into senior
            technical and management roles.
          </p>

          {education.map((edu) => (
            <div key={`${edu.school}-${edu.degree}`} className="education-card">
              <div className="card-header">
                <p className="designation">{edu.degree}</p>
                <p className="date">
                  {edu.date} | {edu.location}
                </p>
              </div>
              <a
                href={edu.url}
                className="organization"
                target="_blank"
                rel="noopener noreferrer"
              >
                {edu.school}
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ScrollPortfolio;
