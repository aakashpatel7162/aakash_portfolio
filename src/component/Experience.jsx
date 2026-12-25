import React, { useState } from 'react';
import ExpandMoreOutlinedIcon from '@mui/icons-material/ExpandMoreOutlined';
import WorkOutlineRoundedIcon from '@mui/icons-material/WorkOutlineRounded';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import data from '../constant/data';
import { useReveal } from '../hooks/useReveal';
import './components.style.css';

const Experience = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const [sectionRef, isVisible] = useReveal();

  return (
    <section
      ref={sectionRef}
      className={`experience-section reveal-section ${isVisible ? 'is-visible' : ''}`}
      id="experience"
    >
      <div className="section-heading">
        <span>Career Journey</span>
        <h2>Professional experience</h2>
        <p>
          A track record of shipping scalable products, leading engineering
          workflows, and improving user experiences.
        </p>
      </div>

      <div className="experience-items">
        {data.experienceData.map((item, index) => {
          const isOpen = openIndex === index;
          const isCurrent = item.period.toLowerCase().includes('present');
          return (
            <article
              className={`experience-item reveal-card ${isOpen ? 'open' : ''}`}
              style={{ '--reveal-delay': `${index * 90}ms` }}
              key={`${item.org}-${item.period}`}
            >
              <div className="experience-index-col">
                <span className="experience-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="experience-item-content">
                <button
                  type="button"
                  className="experience-toggle"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  <div className="experience-item-summary">
                    <div className="experience-title-row">
                      <h3 className="experience-item-title">{item.role}</h3>
                      {isCurrent && (
                        <span className="current-badge">
                          <span className="current-pulse" aria-hidden="true" />
                          Current
                        </span>
                      )}
                    </div>
                    {item.project && (
                      <span className="experience-item-project">{item.project}</span>
                    )}
                    <span className="experience-item-org">
                      <WorkOutlineRoundedIcon fontSize="inherit" aria-hidden="true" />
                      {item.org}
                    </span>
                  </div>

                  <div className="experience-item-meta">
                    <span>
                      <CalendarTodayOutlinedIcon fontSize="inherit" aria-hidden="true" />
                      {item.period}
                    </span>
                    <span>
                      <LocationOnOutlinedIcon fontSize="inherit" aria-hidden="true" />
                      {item.location}
                    </span>
                  </div>

                  <span className="experience-chevron" aria-hidden="true">
                    <ExpandMoreOutlinedIcon />
                  </span>
                </button>

                <div className={`experience-details ${isOpen ? 'visible' : ''}`}>
                  <ul>
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Experience;
