  import React, { useEffect, useState } from 'react';
  import Header from './Header'; 
  import ArrowUpwardOutlinedIcon from '@mui/icons-material/ArrowUpwardOutlined';
  import { Outlet } from 'react-router-dom';
  import './layout.style.css';
  export default function Layout() {
    const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'light');

    const toggleTheme = () => {
      setTheme((currentTheme) => currentTheme === 'light' ? 'dark' : 'light');
    };

    const scrollToTop = () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    useEffect(() => {
      localStorage.setItem('portfolio-theme', theme);
    }, [theme]);

    return (
      <div className="layout" data-theme={theme}>
        <Header
          theme={theme}
          toggleTheme={toggleTheme}
        />
        
        <div className="content">
          <Outlet />
        </div>
        <button
          className="back-to-top"
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUpwardOutlinedIcon />
        </button>
      </div>
    );
  }
