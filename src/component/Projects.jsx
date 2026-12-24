import React from 'react';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import SecurityRoundedIcon from '@mui/icons-material/SecurityRounded';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import data from '../constant/data';
import { useReveal } from '../hooks/useReveal';
import './components.style.css';

const Projects = () => {
  const [sectionRef, isVisible] = useReveal();
  const projects = data.projectsData || [];

  return (
    <section
      ref={sectionRef}
      className={`projects-section reveal-section ${isVisible ? 'is-visible' : ''}`}
      id="projects"
    >
      <div className="projects-inner">
        <div className="section-heading">
          <span>Selected Work</span>
          <h2>Featured projects</h2>
          <p>
            Production-ready applications engineered with a focus on security,
            developer tooling, and clean full-stack architecture.
          </p>
        </div>

        <div className={`projects-grid ${projects.length === 1 ? 'is-single' : ''}`}>
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="project-card reveal-card"
              style={{ '--reveal-delay': `${index * 100}ms` }}
            >
              <div className="project-card-top">
                <div className="project-icon-wrap" aria-hidden="true">
                  <SecurityRoundedIcon />
                </div>
                <div className="project-badges">
                  {project.featured && (
                    <span className="project-featured-badge">
                      <VerifiedOutlinedIcon fontSize="inherit" aria-hidden="true" />
                      Featured
                    </span>
                  )}
                  <span className="project-category-badge">{project.category}</span>
                </div>
              </div>

              <div className="project-card-body">
                <h3>{project.title}</h3>
                <p className="project-summary">{project.summary}</p>

                <ul className="project-highlights">
                  {project.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>

              <div className="project-card-footer">
                <div className="project-tech-list" aria-label="Technologies used">
                  {project.techStack.map((tech) => (
                    <span className="project-tech-pill" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                {project.liveUrl && (
                  <a
                    className="project-demo-btn"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Live Demo</span>
                    <OpenInNewRoundedIcon fontSize="small" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
