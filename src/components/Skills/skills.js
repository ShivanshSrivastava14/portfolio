import React from 'react';
import './skills.css';

import WebDesign from '../../assets/website-design.png';
import AppDesign from '../../assets/app-design.png';

const Skills = () => {
    return (
        <section id='skills'>
            <span className="skillTitle">What I do</span>
            <span className="skillDesc">I am an emerging Web Developer with a focus on crafting clean, responsive, and user-friendly digital experiences. Currently, I am honing my skills in HTML, CSS, and JavaScript to turn creative ideas into functional code with a sharp eye for detail</span>
            <div className="skillBars">
                
               
                <div className="skillBar">
                    <img src={WebDesign} alt="WebDesign" className="skillBarImg" />
                    <div className="skillBarText"> <h2>Website Design</h2>
            <p>This is a demo text.</p>
                    </div>
                </div>
                <div className="skillBar">
                      <img src={AppDesign} alt="AppDesign" className="skillBarImg" />
                         <div className="skillBarText"> <h2>App Design</h2>
                        <p>This is a demo text.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Skills;