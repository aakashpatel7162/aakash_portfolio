import React from 'react';
import Aboutus from '../component/Aboutus';
import Experience from '../component/Experience';
import Projects from '../component/Projects';
import Overview from '../component/Overview';
import Education from '../component/Education';
import Contact from '../component/Contact';
import './home.style.css';

export default function Main() {
  return (
    <div className="main_back">
      <div className="aboutus" id="home">
        <Aboutus />
      </div>
      <Experience />
      <Projects />
      <Overview />
      <Education />
      <Contact />
    </div>
  );
}
