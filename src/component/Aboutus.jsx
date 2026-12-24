import React, { useEffect, useState } from 'react';
import './components.style.css';
import IMAGES from '../assets/images';
import { SiGithub } from 'react-icons/si';
import { AiFillLinkedin, AiOutlineDownload } from 'react-icons/ai';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import { useCountUp } from '../hooks/useReveal';

const SPECIALTIES = [
  'Full-Stack Architecture',
  'Multi-LLM AI Systems',
  'Sub-200ms REST APIs',
  'Scalable React UIs',
];

function MetricCounter({ prefix = '', target, suffix = '', label }) {
  const count = useCountUp(target, 1200);
  return (
    <div className="hero-metric-item">
      <strong>
        {prefix}
        {count}
        {suffix}
      </strong>
      <span>{label}</span>
    </div>
  );
}

const About = () => {
  const [specIndex, setSpecIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = SPECIALTIES[specIndex];
    const speed = isDeleting ? 35 : 65;

    const timer = setTimeout(() => {
      if (!isDeleting && typedText.length < currentWord.length) {
        setTypedText(currentWord.slice(0, typedText.length + 1));
      } else if (!isDeleting && typedText.length === currentWord.length) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && typedText.length > 0) {
        setTypedText(currentWord.slice(0, typedText.length - 1));
      } else if (isDeleting && typedText.length === 0) {
        setIsDeleting(false);
        setSpecIndex((prev) => (prev + 1) % SPECIALTIES.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, specIndex]);

  return (
    <section className="hero-section">
      <div className="hero-copy hero-animate">
        <div className="status-pill">
          <span className="status-dot" aria-hidden="true" />
          <span>Available for Software Engineering Roles</span>
        </div>

        <h1>Building scalable web products &amp; AI-powered experiences.</h1>

        <div className="hero-role" aria-label="Software Developer specialties">
          <span>Software Developer</span>
          <span className="hero-role-divider" aria-hidden="true">•</span>
          <span className="hero-typewriter">
            {typedText}
            <span className="typewriter-cursor" aria-hidden="true">|</span>
          </span>
        </div>

        <p>
          Full-stack software developer with nearly 4 years of experience
          architecting high-performance web applications and multi-LLM AI
          solutions using React.js, Node.js, TypeScript, and FastAPI. Focused
          on clean architecture, measurable performance, and production-ready
          delivery.
        </p>

        <div className="hero-actions">
          <button
            type="button"
            className="primary-button"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span>Let’s work together</span>
            <ArrowForwardRoundedIcon fontSize="small" />
          </button>
          <a
            className="secondary-button"
            href={IMAGES.my_resume}
            download="Aakash_Patel_Resume.pdf"
          >
            <AiOutlineDownload size={18} />
            <span>Download resume</span>
          </a>
        </div>

        <div className="hero-bottom-row">
          <div className="social-row">
            <a
              href="https://www.linkedin.com/in/aakash-patel-9b24531a2/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <AiFillLinkedin size={20} />
            </a>
            <a
              href="https://github.com/aakashpatel7162"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <SiGithub size={19} />
            </a>
            <a
              className="schedule-call-link"
              href="mailto:aakashpatel7162@gmail.com?subject=Schedule%20a%20call&body=Hi%20Aakash,%0D%0A%0D%0AI%20would%20like%20to%20schedule%20a%20call.%20Please%20share%20your%20available%20times."
              aria-label="Schedule a call"
              title="Schedule a call"
            >
              <CalendarMonthOutlinedIcon fontSize="small" />
            </a>
          </div>
        </div>

        <div className="hero-metrics" aria-label="Key engineering metrics">
          <MetricCounter target={3.5} suffix="+ yrs" label="Engineering Experience" />
          <MetricCounter target={40} suffix="%" label="Faster AI Workflows" />
          <MetricCounter target={30} suffix="%" label="Faster UI Performance" />
          <MetricCounter prefix="<" target={200} suffix="ms" label="API Response Times" />
        </div>
      </div>

      <div className="hero-image hero-image-animate" aria-label="Aakash Patel portrait">
        <div className="hero-image-frame">
          <div className="hero-telemetry-pill" aria-hidden="true">
            <span className="telemetry-dot" />
            <code>api.status: 200 OK</code>
          </div>
          <img src={IMAGES.aakash_gimini_image} alt="Aakash Patel" />
          {/* <div className="hero-image-badge"> */}
          {/* <span className="badge-title">Aakash Patel</span> */}
          {/* <span className="badge-sub">React • Node.js • FastAPI</span> */}
          {/* </div> */}
        </div>
      </div>
    </section>
  );
};

export default About;
