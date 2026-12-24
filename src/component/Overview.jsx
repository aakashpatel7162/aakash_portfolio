import { useMemo, useRef, useState } from 'react';
import data from '../constant/data';
import { useReveal } from '../hooks/useReveal';
import SKILL_SCREENS from '../skillScreens';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import MonitorOutlinedIcon from '@mui/icons-material/MonitorOutlined';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import {
  SiReact, SiJavascript, SiTypescript, SiHtml5, SiCss3, SiMui,
  SiTailwindcss, SiRedux, SiNodedotjs, SiExpress, SiFastapi,
  SiMongodb, SiMysql, SiRedis, SiDocker, SiGooglecloud,
  SiGit, SiGithub, SiPostman, SiSwagger, SiJira, SiFigma,
  SiSocketdotio, SiGithubcopilot
} from 'react-icons/si';
import {
  FaAws, FaCode, FaServer, FaDatabase, FaRobot, FaUsers,
  FaProjectDiagram, FaKey, FaCubes, FaCloud, FaTerminal,
  FaLayerGroup, FaPlug, FaNetworkWired
} from 'react-icons/fa';
import './components.style.css';

const skillIcons = {
  "React.js": SiReact,
  "JavaScript (ES6+)": SiJavascript,
  "TypeScript": SiTypescript,
  "HTML5": SiHtml5,
  "CSS3": SiCss3,
  "HTML5 & CSS3": SiHtml5,
  "Material UI": SiMui,
  "Tailwind CSS": SiTailwindcss,
  "Redux": SiRedux,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  "Node.js & Express.js": SiNodedotjs,
  "FastAPI": SiFastapi,
  "REST APIs": FaServer,
  "REST APIs & API Gateways": FaServer,
  "WebSockets": FaPlug,
  "API Gateways": FaProjectDiagram,
  "Microservices": FaCubes,
  "MongoDB": SiMongodb,
  "MySQL": SiMysql,
  "MySQL & SQL": SiMysql,
  "SQL": FaDatabase,
  "Redis": SiRedis,
  "Docker": SiDocker,
  "CI/CD (CircleCI, SonarQube)": FaLayerGroup,
  "CI/CD (CircleCI & SonarQube)": FaLayerGroup,
  "AWS (S3, EC2)": FaAws,
  "AWS (EC2, S3) & GCP": FaAws,
  "GCP": SiGooglecloud,
  "Git": SiGit,
  "GitHub": SiGithub,
  "Git & GitHub": SiGit,
  "Postman": SiPostman,
  "Swagger": SiSwagger,
  "Postman & Swagger": SiPostman,
  "Jira": SiJira,
  "Figma": SiFigma,
  "Cursor": FaTerminal,
  "GitHub Copilot": SiGithubcopilot,
  "Claude Code": FaRobot,
  "AI Dev Tools (Cursor, Copilot, Claude Code)": FaRobot,
  "Agile/Scrum": FaUsers,
  "OOP": FaProjectDiagram,
  "DBMS": FaDatabase,
  "CAP Theorem": FaCloud,
  "JWT Authentication": FaKey,
  "JWT Auth & Security": FaKey,
  "Socket.IO": SiSocketdotio,
  "WebSockets / Socket.IO": SiSocketdotio,
  "Computer Networking": FaNetworkWired
};

const OverviewSection = () => {
  const [sectionRef, isVisible] = useReveal();
  const monitorRef = useRef(null);
  const categories = useMemo(
    () => ['All', ...data.resumeSkills.map((g) => g.category)],
    []
  );
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState({
    name: data.resumeSkills[0].skills[0],
    category: data.resumeSkills[0].category,
  });
  const [isMonitorOpen, setIsMonitorOpen] = useState(false);

  const ActiveSkillScreen = SKILL_SCREENS[selectedSkill.name];
  const skillSlug = selectedSkill.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  const visibleGroups = useMemo(() => {
    if (activeCategory === 'All') return data.resumeSkills;
    return data.resumeSkills.filter((g) => g.category === activeCategory);
  }, [activeCategory]);

  const [monitorCategory, setMonitorCategory] = useState(
    data.resumeSkills[0].category
  );

  const monitorSkills = useMemo(() => {
    const group = data.resumeSkills.find((g) => g.category === monitorCategory);
    if (!group) return [];
    return group.skills.map((name) => ({ name, category: group.category }));
  }, [monitorCategory]);

  const currentSkillIndex = monitorSkills.findIndex(
    (s) => s.name === selectedSkill.name
  );

  const handleSelectSkill = (name, category) => {
    setSelectedSkill({ name, category });
    setMonitorCategory(category);
    setIsMonitorOpen(true);
    setTimeout(() => {
      monitorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  };

  const handleMonitorCategoryChange = (category) => {
    setMonitorCategory(category);
    const group = data.resumeSkills.find((g) => g.category === category);
    if (group && group.skills.length > 0) {
      setSelectedSkill({ name: group.skills[0], category: group.category });
    }
  };

  const handleCycleSkill = (direction) => {
    if (monitorSkills.length === 0) return;
    const baseIndex = currentSkillIndex === -1 ? 0 : currentSkillIndex;
    const nextIndex =
      (baseIndex + direction + monitorSkills.length) % monitorSkills.length;
    setSelectedSkill(monitorSkills[nextIndex]);
  };

  const handleOpenMonitorCTA = () => {
    setIsMonitorOpen(true);
    setTimeout(() => {
      monitorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  };

  return (
    <section
      ref={sectionRef}
      className={`overview-section reveal-section ${isVisible ? 'is-visible' : ''}`}
      id="overview"
    >
      <div className="overview-inner">
        <div className="section-heading">
          <span>Technical Capabilities</span>
          <h2>Skills built for modern products</h2>
          <p>
            From accessible interfaces to scalable backend services and AI
            integrations. Select any technology below to inspect how it works
            in action.
          </p>
        </div>

        <div className="skills-toolbar">
          <div className="skill-filter-bar" role="tablist" aria-label="Filter skills by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`skill-filter-tab ${activeCategory === category ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="learn-skill-cta"
            onClick={handleOpenMonitorCTA}
          >
            <span className="learn-cta-dot" aria-hidden="true" />
            <MonitorOutlinedIcon fontSize="small" />
            <span>Learn any skill with Aakash</span>
          </button>
        </div>

        <div className="resume-skills-grid">
          {visibleGroups.map((group, index) => (
            <article
              className="resume-skill-card reveal-card"
              style={{ '--reveal-delay': `${index * 80}ms` }}
              key={group.category}
            >
              <div className="resume-skill-heading">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{group.category}</h3>
              </div>
              <div className="skill-chip-grid">
                {group.skills.map((skill) => {
                  const Icon = skillIcons[skill] || FaCode;
                  const isSelected = selectedSkill.name === skill;
                  return (
                    <button
                      type="button"
                      key={skill}
                      className={`skill-chip ${isSelected ? 'is-selected' : ''}`}
                      onClick={() => handleSelectSkill(skill, group.category)}
                      aria-pressed={isSelected}
                    >
                      <span className="skill-chip-icon">
                        <Icon aria-hidden="true" />
                      </span>
                      <span className="skill-chip-name">{skill}</span>
                    </button>
                  );
                })}
              </div>
            </article>
          ))}
        </div>

        <div ref={monitorRef} className="skill-monitor-wrapper">
          {isMonitorOpen && (
            <div
              className="skill-monitor"
              data-category={monitorCategory}
              role="region"
              aria-label={`${selectedSkill.name} interactive screen`}
            >
              <div className="skill-monitor-bar">
                <div className="monitor-dots" aria-hidden="true">
                  <span className="dot-red" />
                  <span className="dot-yellow" />
                  <span className="dot-green" />
                </div>

                <div className="monitor-address">
                  <MonitorOutlinedIcon fontSize="inherit" aria-hidden="true" />
                  <span>skill-screen://{skillSlug}</span>
                </div>

                <div className="monitor-actions">
                  <span className="monitor-live-badge">
                    <span className="monitor-live-dot" aria-hidden="true" />
                    {monitorCategory}
                  </span>
                  <button
                    type="button"
                    className="monitor-close-btn"
                    onClick={() => setIsMonitorOpen(false)}
                    aria-label="Close skill monitor"
                    title="Close monitor"
                  >
                    <CloseRoundedIcon fontSize="small" />
                  </button>
                </div>
              </div>

              <div className="monitor-category-bar" role="tablist" aria-label="Monitor skill categories">
                {data.resumeSkills.map((group, idx) => (
                  <button
                    key={group.category}
                    type="button"
                    role="tab"
                    aria-selected={monitorCategory === group.category}
                    className={`monitor-cat-tab ${monitorCategory === group.category ? 'is-active' : ''}`}
                    onClick={() => handleMonitorCategoryChange(group.category)}
                  >
                    <span className="monitor-cat-num">{String(idx + 1).padStart(2, '0')}</span>
                    <span>{group.category}</span>
                  </button>
                ))}
              </div>

              <div className="monitor-skill-switcher" aria-label="Switch skill inside monitor">
                <button
                  type="button"
                  className="monitor-nav-arrow"
                  onClick={() => handleCycleSkill(-1)}
                  aria-label="Previous skill"
                  title="Previous skill"
                >
                  <ChevronLeftRoundedIcon fontSize="small" />
                </button>

                <div className="monitor-skill-pills">
                  {monitorSkills.map((item) => {
                    const isActive = selectedSkill.name === item.name;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        className={`monitor-skill-pill ${isActive ? 'is-active' : ''}`}
                        onClick={() => setSelectedSkill(item)}
                      >
                        {item.name}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  className="monitor-nav-arrow"
                  onClick={() => handleCycleSkill(1)}
                  aria-label="Next skill"
                  title="Next skill"
                >
                  <ChevronRightRoundedIcon fontSize="small" />
                </button>
              </div>

              <div className="skill-monitor-viewport" key={selectedSkill.name}>
                {ActiveSkillScreen ? (
                  <ActiveSkillScreen />
                ) : (
                  <p className="skill-screen-empty">
                    No screen component found for {selectedSkill.name}.
                  </p>
                )}
              </div>

              <div className="skill-monitor-stand" aria-hidden="true">
                <div className="monitor-neck" />
                <div className="monitor-base" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default OverviewSection;
