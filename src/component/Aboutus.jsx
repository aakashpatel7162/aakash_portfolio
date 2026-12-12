import React from "react";
import "./components.style.css";
import IMAGES from "../assets/images";
import { SiGithub } from "react-icons/si";
import { AiFillLinkedin } from "react-icons/ai";
import { AiOutlineDownload } from "react-icons/ai";
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';

const About = () => {
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <span className="eyebrow">Hello, I'm Aakash Patel.</span>
        <h1>I build scalable digital products &amp; AI-powered experiences.</h1>
        <div className="hero-role">
          <span>Software Developer</span>
          <span className="hero-role-divider" aria-hidden="true">|</span>
          <span>Frontend &amp; Backend Engineering</span>
          <span className="hero-role-divider" aria-hidden="true">|</span>
          <span>AI Integrations</span>
        </div>
        <p>
          Full-stack software developer with nearly 4 years of experience
          building high-performance web applications and AI-powered solutions
          using React.js, Node.js, TypeScript, and modern technologies. Focused
          on creating scalable architectures, optimizing application performance,
          and delivering production-ready products.
        </p>
        <div className="hero-actions">
          <button
            className="primary-button"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }
          >
            Let’s work together
          </button>
          <a className="secondary-button" href={IMAGES.my_resume} download="aakash_resume.pdf">
            <AiOutlineDownload size={19} />
            Download resume
          </a>
        </div>
        <div className="social-row">
          <a href="https://www.linkedin.com/in/aakash-patel-9b24531a2/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <AiFillLinkedin size={22} />
          </a>
          <a href="https://github.com/aakashpatel7162" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <SiGithub size={21} />
          </a>
          <a
            className="schedule-call-link"
            href="mailto:aakashpatel7162@gmail.com?subject=Schedule%20a%20call&body=Hi%20Aakash,%0D%0A%0D%0AI%20would%20like%20to%20schedule%20a%20call.%20Please%20share%20your%20available%20times."
            aria-label="Schedule a call"
            title="Schedule a call"
          >
            <CalendarMonthOutlinedIcon />
          </a>
        </div>
      </div>
      <div className="hero-image" aria-label="Aakash Patel profile illustration">
        <div className="hero-image-glow" />
        <img src={IMAGES.aakash_gimini_image} alt="Aakash Patel" />
      </div>
    </section>
  );
};

export default About;
