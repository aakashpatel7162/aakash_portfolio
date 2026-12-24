import data from '../constant/data';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import { useReveal } from '../hooks/useReveal';
import './components.style.css';

const Education = () => {
  const [sectionRef, isVisible] = useReveal();
  const orderedEducation = [
    data.educationData.find((item) => item.level === 'Project Internship'),
    data.educationData.find((item) => item.level === 'Bachelor of Engineering'),
    data.educationData.find((item) => item.level === 'Higher Secondary'),
    data.educationData.find((item) => item.level === 'High School'),
  ].filter(Boolean);

  return (
    <section
      ref={sectionRef}
      className={`education-section reveal-section ${isVisible ? 'is-visible' : ''}`}
      id="education"
    >
      <div className="education-inner">
        <div className="section-heading">
          <span>Education &amp; Internship</span>
          <h2>Academic foundation</h2>
          <p>
            Engineering background in Electronics &amp; Communication paired with
            hands-on industry training.
          </p>
        </div>

        <div className="education-timeline">
          {orderedEducation.map((item, index) => (
            <article
              className="education-card reveal-card"
              style={{ '--reveal-delay': `${index * 90}ms` }}
              key={item.level}
            >
              <span className="timeline-dot" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="education-card-content">
                <div className="education-card-top">
                  <span className="education-label">
                    <SchoolOutlinedIcon fontSize="inherit" aria-hidden="true" />
                    {item.level}
                  </span>
                  <span className="education-year">{item.period}</span>
                </div>
                <div className="education-card-middle">
                  <h3>{item.school}</h3>
                  <span className="education-score-pill">{item.score}</span>
                </div>
                {item.detail && <p className="education-detail">{item.detail}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
