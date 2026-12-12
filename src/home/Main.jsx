import React from 'react';
import Aboutus from '../component/Aboutus'; // Your Aboutus component
import Experience from '../component/Experience'; // Your Experience component
import Overview from '../component/Overview';
import Contact from '../component/Contact'; // Your Contact component
import './home.style.css';

export default function Main() {
    return (
        <div className="main_back">
            <div className="aboutus" id="home">
                <Aboutus />
            </div>

            <Experience />
            <Overview />
            <Contact />
        </div>
    );
}
