import { useState } from "react";
import data from "../constant/data";
import Education from "./Education";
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

const getSkillDetail = (skill, category) => {
  const detail = skillDetails[skill];
  if (detail?.description) return detail;
  return {
    description: `Aakash uses ${skill} to build reliable, production-ready solutions.`,
    diagram: diagramByCategory[category]
  };
};

const diagramByCategory = {
  "Frontend": ["User", "Skill", "Screen"],
  "Backend & AI Integrations": ["Request", "Skill", "Response"],
  "Databases & DevOps": ["App", "Skill", "Result"],
  "Tools & Core Engineering": ["Task", "Skill", "Output"]
};

const skillDetails = {
  "React.js": {
    description: "I optimize component trees and custom state management to boost frontend loading speeds by 30%, build WCAG-accessible UIs, and increase user session retention by 20%.",
    diagram: ["User Action", "React State / Hooks", "FastAPI / Node API"]
  },
  "JavaScript (ES6+)": {
    description: "I write clean asynchronous code using promises, closures, and modern ES6+ patterns to power real-time dashboards and interactive web applications.",
    diagram: ["Event Trigger", "Async / Promises", "Dynamic UI"]
  },
  "TypeScript": {
    description: "I enforce strict static typing across complex frontend and backend codebases, catching bugs at compile time and ensuring reliable refactoring.",
    diagram: ["Strict Interfaces", "Type Check", "Safe Build"]
  },
  "Material UI": {
    description: "I customize accessible component libraries to deliver clean, enterprise-grade dashboards like my Care Management Portal for patient monitoring.",
    diagram: ["Custom Theme", "MUI Components", "Accessible App"]
  },
  "Tailwind CSS": {
    description: "I build responsive, mobile-first interfaces rapidly using utility-first styling and consistent design tokens without bloated stylesheets.",
    diagram: ["Design Tokens", "Utility Classes", "Responsive UI"]
  },
  "Redux": {
    description: "I architect predictable global state stores for multi-view applications, keeping complex user sessions and real-time data synchronized across components.",
    diagram: ["UI Dispatch", "Redux Store", "Synced Views"]
  },
  "Node.js & Express.js": {
    description: "I build high-throughput RESTful services and middleware with JWT authentication and Stripe billing, maintaining sub-200ms backend response times.",
    diagram: ["Client Req", "Express / Auth", "Sub-200ms Res"]
  },
  "FastAPI": {
    description: "I architect high-speed Python APIs for multi-LLM AI assistants, powering automated email drafting, meeting summaries, and dynamic quality scoring.",
    diagram: ["Prompt Req", "FastAPI + LLMs", "Scored Output"]
  },
  "REST APIs & API Gateways": {
    description: "I design versioned, documented endpoints with rate limiting, validation, and centralized routing for seamless frontend-to-backend integration.",
    diagram: ["API Gateway", "Validation / Auth", "JSON Response"]
  },
  "WebSockets / Socket.IO": {
    description: "I implement bidirectional, event-driven connections to deliver live health metrics, instant notifications, and real-time sentiment updates.",
    diagram: ["Server Event", "WS Channel", "Live UI Update"]
  },
  "Microservices": {
    description: "I decouple core business domains—such as billing, AI inference, and user management—into independent services for fault isolation and scaling.",
    diagram: ["API Router", "Isolated Service", "Dedicated DB"]
  },
  "MongoDB": {
    description: "I design flexible document schemas and indexing strategies to store unstructured AI outputs, user logs, and high-volume application data.",
    diagram: ["JSON Payload", "Indexed Collection", "Fast Query"]
  },
  "MySQL & SQL": {
    description: "I model relational schemas, write optimized joins and aggregations, and manage transactional data for subscriptions and healthcare records.",
    diagram: ["Normalized Schema", "Indexed SQL", "ACID Commit"]
  },
  "Redis": {
    description: "I implement in-memory caching with TTL invalidation and session storage to cut redundant database hits and keep API latency under 200ms.",
    diagram: ["API Request", "Redis Cache Hit", "Instant Res"]
  },
  "Docker": {
    description: "I containerize frontend and backend services to guarantee identical environments from local development through cloud production deployments.",
    diagram: ["Dockerfile", "Container Image", "Cloud Runtime"]
  },
  "CI/CD (CircleCI & SonarQube)": {
    description: "I automate build, test, and static code analysis pipelines—enforcing coverage standards and cutting production deployment bugs by 25%.",
    diagram: ["Git Push", "SonarQube + Tests", "Auto Deploy"]
  },
  "AWS (EC2, S3) & GCP": {
    description: "I deploy scalable cloud compute instances, manage secure object storage via S3, and configure cloud infrastructure for reliable uptime.",
    diagram: ["Build Artifact", "S3 / Cloud Storage", "EC2 / Cloud Host"]
  },
  "Git & GitHub": {
    description: "I manage feature branching workflows, pull request code reviews, and release versioning across Agile teams with a 95%+ on-time delivery rate.",
    diagram: ["Feature Branch", "PR Code Review", "Main Release"]
  },
  "Postman & Swagger": {
    description: "I author interactive OpenAPI/Swagger specs and automated Postman test suites to streamline API debugging and frontend collaboration.",
    diagram: ["OpenAPI Spec", "Postman Tests", "Verified API"]
  },
  "AI Dev Tools (Cursor, Copilot, Claude Code)": {
    description: "I integrate AI-assisted coding workflows for rapid prototyping, test generation, and refactoring—accelerating feature delivery without sacrificing quality.",
    diagram: ["Architecture Plan", "AI Pair Coding", "Human Review"]
  },
  "JWT Auth & Security": {
    description: "I secure applications using stateless JWT tokens, role-based access control (RBAC), and protected webhook verification for payment flows.",
    diagram: ["User Login", "Signed JWT", "RBAC Route"]
  },
  "HTML5 & CSS3": {
    description: "I structure semantic, SEO-friendly markup with modern CSS Grid and Flexbox layouts that meet WCAG accessibility standards.",
    diagram: ["Semantic HTML", "Grid / Flexbox", "WCAG Compliant"]
  }
};

const OverviewSection = () => {
  const [flippedSkill, setFlippedSkill] = useState(null);

  const toggleSkill = (skill) => {
    setFlippedSkill((current) => current === skill ? null : skill);
  };

  return (
    <section className="overview-section" id="overview">
      <div className="section-heading">
        <span>Capabilities</span>
        <h2>Skills built for modern products</h2>
        <p>From interface design to scalable backend services, I bring ideas to life end to end.</p>
      </div>
      <div className="resume-skills-grid">
        {data.resumeSkills.map((group, index) => (
          <article className="resume-skill-card" key={group.category}>
            <div className="resume-skill-heading">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{group.category}</h3>
            </div>
            <div className="skill-flip-grid">
              {group.skills.map((skill) => {
                const Icon = skillIcons[skill] || FaCode;
                const detail = getSkillDetail(skill, group.category);
                const isFlipped = flippedSkill === skill;
                const diagram = detail.diagram || diagramByCategory[group.category];
                return (
                  <button
                    type="button"
                    className={`skill-flip-card ${isFlipped ? 'is-flipped' : ''}`}
                    key={skill}
                    onClick={() => toggleSkill(skill)}
                    aria-pressed={isFlipped}
                    aria-label={`${isFlipped ? 'Hide' : 'Show'} details about ${skill}`}
                  >
                    <span className="skill-card-inner">
                      <span className="skill-card-face skill-card-front">
                        <span className="skill-card-category">{group.category}</span>
                        <span className="skill-card-icon"><Icon aria-hidden="true" /></span>
                        <span className="skill-card-name">{skill}</span>
                        <span className="skill-card-hint">Click to learn</span>
                      </span>
                      <span className="skill-card-face skill-card-back">
                        <span className="skill-card-category">{group.category}</span>
                        <span className="skill-card-name">{skill}</span>
                        <span className="detail-line detail-description">{detail.description}</span>
                        <span className="skill-diagram" aria-label={`${skill} workflow diagram`}>
                          {diagram.map((label, diagramIndex) => (
                            <span className="diagram-part" key={`${label}-${diagramIndex}`}>
                              <span className={diagramIndex === 1 ? "diagram-node diagram-node-main" : "diagram-node"}>
                                {diagramIndex === 1 ? skill : label}
                              </span>
                              {diagramIndex < 2 && <span className="diagram-arrow" aria-hidden="true">→</span>}
                            </span>
                          ))}
                        </span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </article>
        ))}
      </div>
      <Education />
    </section>
  );
};

export default OverviewSection;
