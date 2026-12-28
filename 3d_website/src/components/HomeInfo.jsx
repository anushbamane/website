
import { Link } from 'react-router-dom';
import { arrow } from '../assets/icons';

const InfoBox = ({ text, link, btnText }) => (
    <div className="info-box">
        <p className="font-medium sm:text-xl text-center">{text}</p>
        <Link to={link} className="neo-brutalism-white neo-btn">
            {btnText}
            <img src={arrow} className="w-4 h-4 object-contain" />
        </Link>
    </div>
)

const renderContent = {
    1: (
        <h1 className="sm:text-xl text-base sm:leading-snug leading-snug text-center neo-brutalism-blue py-3 sm:py-4 px-2 sm:px-8 text-white mx-14">
        Hi, I am <span className="font-semibold">Anush</span> 👋
        <br/>
        Focused on building a career as a SOC Analyst through hands-on projects, while experimenting and creating projects 
        across game development, 3D art, and other fields of technology.
        </h1>
    ),
    2: (
        <InfoBox
            text="Familiar with SIEM configuration, Network security, and log analysis."
            link="/about"
            btnText="Know more"
        />
    ),
    3: (
        <InfoBox
            text="Cybersecurity, gamedev and other projects I’ve been building along the way. Feel free to explore them."
            link="/projects" 
            btnText="Explore Projects"
        />
    ),
    4: (
        <InfoBox 
            text="Open to new opportunities. Feel free to reach out."
            link="/contact"
            btnText="Get in touch"
        />
    ),
}

const HomeInfo = ({ currentStage }) => {
    console.log(currentStage);
    return renderContent[currentStage] || null;
}

export default HomeInfo