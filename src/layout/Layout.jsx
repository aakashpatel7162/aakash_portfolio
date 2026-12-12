  import React, { useEffect, useState } from 'react';
  import Header from './Header'; 
  import { Outlet } from 'react-router-dom';
  import './layout.style.css';
  export default function Layout() {
    const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'light');

    const toggleTheme = () => {
      setTheme((currentTheme) => currentTheme === 'light' ? 'dark' : 'light');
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
      </div>
    );
  }
