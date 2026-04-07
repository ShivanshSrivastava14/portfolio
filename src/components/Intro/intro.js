
import './intro.css'
import PP from '../../assets/photo.png'
import { Link } from 'react-scroll';
import hireMe from '../../assets/hireme.png';

const Intro = () => {
    return (
        <section id="intro">
            <div className="introContent">
              <span className="hello">Hello</span> 
              <span className="i">I'am</span>
              <span className="introname">Shivansh</span> 
              <span className="wd"> a Web Developer</span>
              <p className="txt">passionate about turning complex problems into elegant,<br /> high-performance web applications.</p><br />

             <Link> <button className="btn"><img src={hireMe} alt="Hire Me" className="hireMeIcon"/>Hire me</button>
</Link>

            </div>
        
        <img src={PP} alt="Profile " className="PP" />
        </section>
    )

   
}
 export default Intro;