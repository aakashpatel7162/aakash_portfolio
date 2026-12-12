import React, { useEffect, useState, useCallback } from 'react';
import data from "../constant/data";
import './layout.style.css';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';

const SECTION_IDS = ['home', 'experience', 'overview', 'contact'];

export default function Header({ theme, toggleTheme }) {
  const { profile } = data;
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = useCallback((scrollTo) => {
    setActiveIndex(scrollTo);
    document.getElementById(SECTION_IDS[scrollTo])?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveIndex(SECTION_IDS.indexOf(entry.target.id));
          }
        });
      },
      { rootMargin: '-35% 0px -55%', threshold: 0 }
    );

    SECTION_IDS.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header className="header_main">
      <nav className="center_nav" aria-label="Main navigation">
        {data.header_list.map((text, index) => (
          <button
            key={text}
            className={`nav_link ${activeIndex === index ? 'active_nav_ink' : ''}`}
            onClick={() => handleScroll(index)}
          >
            {text}
          </button>
        ))}
      </nav>

      <div className="header-actions">
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
        >
          {theme === 'light' ? <DarkModeOutlinedIcon /> : <LightModeOutlinedIcon />}
        </button>
        <div className="profile_section">
          <span className="profile_avatar" aria-hidden="true">
            <AccountCircleOutlinedIcon />
          </span>
          <div className="profile_info">
            <span>{profile.name}</span>
            <small>{profile.occupation}</small>
          </div>
        </div>
      </div>
    </header>
  );
}
