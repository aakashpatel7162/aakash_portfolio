import data from "../constant/data";
import './components.style.css';

const Education = () => {
  const orderedEducation = [
    data.educationData.find((item) => item.level === "Project Internship"),
    data.educationData.find((item) => item.level === "Bachelor of Engineering"),
    data.educationData.find((item) => item.level === "Higher Secondary"),
    data.educationData.find((item) => item.level === "High School")
  ].filter(Boolean);

  return (
    <div className="education-inline" id="education">
      <div className="section-heading education-heading">
        <span>Education &amp; Internship</span>
        <h2>Learning journey</h2>
      </div>
      <div className="education-timeline">
        {orderedEducation.map((item, index) => (
          <article className="education-card" key={item.level}>
            <span className="education-step">{String(index + 1).padStart(2, '0')}</span>
            <div className="education-card-content">
              <div className="education-card-top">
                <span className="education-label">{item.level}</span>
                <span className="education-year">{item.period}</span>
              </div>
              <div className="education-card-middle">
                <h3>{item.school}</h3>
                <strong>{item.score}</strong>
              </div>
              {item.detail && <p className="education-detail">{item.detail}</p>}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Education;
