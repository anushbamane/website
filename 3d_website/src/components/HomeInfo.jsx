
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
        <h1 className="w-[calc(100%-2rem)] max-w-4xl mx-auto text-base sm:text-lg lg:text-xl leading-snug text-center neo-brutalism-blue py-3 sm:py-4 px-4 sm:px-6 lg:px-8 text-white">
        Hi, I am <span className="font-semibold">Anush</span> 👋
        <br/>
        Building a career as a SOC Analyst through practical projects, alongside creative work in game development and 3D art.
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