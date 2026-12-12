import React, { useState } from "react";
import ExpandMoreOutlinedIcon from '@mui/icons-material/ExpandMoreOutlined';
import data from "../constant/data"; 
import './components.style.css'; 

const Experience = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="experience-section" id="experience">
      <div className="section-heading">
        <span>Career journey</span>
        <h2>Professional experience</h2>
        <p>A track record of building useful products and improving user experiences.</p>
      </div>
      <div className="experience-items">
        {data.experienceData.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <article className={`experience-item ${isOpen ? 'open' : ''}`} key={item.role}>
              <span className="experience-number">{String(index + 1).padStart(2, '0')}</span>
              <div className="experience-item-content">
                <button
                  className="experience-toggle"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  <span className="experience-item-summary">
                    <h3 className="experience-item-title">{item.role}</h3>
                    <span className="experience-item-org">{item.org}</span>
                  </span>
                  <span className="experience-item-meta">
                    <span>{item.period}</span>
                    <span>{item.location}</span>
                  </span>
                  <ExpandMoreOutlinedIcon />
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
