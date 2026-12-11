import React from 'react';
import { Link } from 'react-router-dom';
import { profile, skills, experiences, education } from '../data/profile';
import './Resume.css';

const Resume = () => {
  return (
    <div className="container resume-page">
      <Link to="/" className="back-home-link">
        ← Back to Home
      </Link>
      <div className="resume-container">
        <div className="resume-header">
          <h1>{profile.name}</h1>
          <p className="resume-contact">
            <a href={`mailto:${profile.email}`}>{profile.email}</a> •{' '}
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>{' '}
            •{' '}
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </p>
        </div>

        <div className="resume-section">
          <h2>SUMMARY</h2>
          <p>{profile.resumeSummary}</p>
        </div>

        <div className="resume-section">
          <h2>SKILLS</h2>
          <p>
            <strong>Languages:</strong> {skills.languages}
          </p>
          <p>
            <strong>AWS Services:</strong> {skills.aws}
          </p>
          <p>
            <strong>Technologies:</strong> {skills.technologies}
          </p>
        </div>

        <div className="resume-section">
          <h2>EXPERIENCE</h2>

          {experiences.map((exp) => (
            <div key={`${exp.organization}-${exp.fullDate}`} className="resume-job">
              <div className="resume-job-header">
                <div>
                  <strong>{exp.role}</strong>
                  <span className="resume-company"> - {exp.organization}</span>
                </div>
                <div className="resume-date">{exp.fullDate}</div>
              </div>

              {exp.subRoles ? (
                exp.subRoles.map((sub) => (
                  <div key={sub.team} className="resume-role">
                    <strong>{sub.team}</strong> <em>({sub.fullPeriod})</em>
                    <ul>
                      {sub.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))
              ) : (
                <ul>
                  {exp.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                  <li>Technologies: {exp.technologies}</li>
                </ul>
              )}
            </div>
          ))}
        </div>

        <div className="resume-section">
          <h2>EDUCATION</h2>

          {education.map((edu) => (
            <div key={`${edu.school}-${edu.degree}`} className="resume-job">
              <div className="resume-job-header">
                <div>
                  <strong>{edu.degree}</strong>
                  <span className="resume-company"> - {edu.school}</span>
                </div>
                <div className="resume-date">{edu.date}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="resume-print-button">
          <button type="button" onClick={() => window.print()} className="btn btn-primary">
            Download as PDF
          </button>
        </div>
      </div>
    </div>
  );
};

export default Resume;
