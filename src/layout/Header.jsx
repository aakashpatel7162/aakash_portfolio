import React, { useEffect, useState, useCallback } from 'react';
import data from '../constant/data';
import IMAGES from '../assets/images';
import './layout.style.css';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'overview', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Header({ theme, toggleTheme }) {
  const { profile } = data;
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleScroll = useCallback((id) => {
    setActiveId(id);
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55%', threshold: 0 }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header className={`header_main ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="header_inner">
        <button
          type="button"
          className="brand_button"
          onClick={() => handleScroll('home')}
          aria-label="Go to top"
        >
          <span className="brand_monogram" aria-hidden="true">AP</span>
          <span className="brand_text">
            <strong>{profile.name}</strong>
            <small>{profile.occupation}</small>
          </span>
        </button>

        <nav className={`center_nav ${mobileOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {NAV_ITEMS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className={`nav_link ${activeId === id ? 'active_nav_ink' : ''}`}
              onClick={() => handleScroll(id)}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <a
            className="header_resume_btn"
            href={IMAGES.my_resume}
            download="Aakash_Patel_Resume.pdf"
          >
            <DownloadRoundedIcon fontSize="small" />
            <span>Resume</span>
          </a>
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? <DarkModeOutlinedIcon fontSize="small" /> : <LightModeOutlinedIcon fontSize="small" />}
          </button>
          <button
            type="button"
            className="mobile_menu_btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <CloseRoundedIcon fontSize="small" /> : <MenuRoundedIcon fontSize="small" />}
          </button>
        </div>
      </div>
    </header>
  );
}
