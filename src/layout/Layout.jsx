import React, { useEffect, useState } from 'react';
import Header from './Header';
import ArrowUpwardOutlinedIcon from '@mui/icons-material/ArrowUpwardOutlined';
import { Outlet } from 'react-router-dom';
import { SiGithub } from 'react-icons/si';
import { AiFillLinkedin } from 'react-icons/ai';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
// import PortfolioBot from '../component/PortfolioBot';
import './layout.style.css';

export default function Layout() {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'light');
  const [showTopBtn, setShowTopBtn] = useState(false);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="layout" data-theme={theme}>
      <Header theme={theme} toggleTheme={toggleTheme} />

      <main className="content">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <div className="footer-brand">
            <span className="brand_monogram" aria-hidden="true">AP</span>
            <div>
              <strong>Aakash Patel</strong>
              <p>Full-Stack Software Developer &amp; AI Integrations</p>
            </div>
          </div>

          <div className="footer-links" aria-label="Footer social links">
            <a
              href="https://www.linkedin.com/in/aakash-patel-9b24531a2/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <AiFillLinkedin size={19} />
            </a>
            <a
              href="https://github.com/aakashpatel7162"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <SiGithub size={18} />
            </a>
            <a
              href="mailto:aakashpatel7162@gmail.com"
              aria-label="Email Aakash Patel"
            >
              <EmailOutlinedIcon fontSize="small" />
            </a>
          </div>
        </div>
        <div className="site-footer-bottom">
          <span>© {new Date().getFullYear()} Aakash Patel. All rights reserved.</span>
          <span>Pune, India • Open to impactful engineering roles</span>
        </div>
      </footer>

      {showTopBtn && (
        <button
          className="back-to-top"
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUpwardOutlinedIcon fontSize="small" />
        </button>
      )}

      <PortfolioBot />
    </div>
  );
}
