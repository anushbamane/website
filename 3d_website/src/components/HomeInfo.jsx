
import { Link } from 'react-router-dom';
import { arrow } from '../assets/icons';

const InfoBox = ({ text, link, btnText }) => (
    <div className="info-box home-drag-area select-none">
        <p className="font-medium sm:text-xl text-center">{text}</p>
        <Link to={link} className="neo-brutalism-white neo-btn">
            {btnText}
            <img src={arrow} className="w-4 h-4 object-contain" />
        </Link>
    </div>
)

const renderContent = {
    1: (
        <h1 className="home-drag-area select-none pointer-events-auto touch-pan-y sm:text-xl sm:leading-snug text-center neo-brutalism-blue py-4 px-8 text-white mx-5">
        Hi, I am <span className="font-semibold">Anush</span> 👋
        <br/>
        Focused on building a career as a SOC Analyst through hands-on projects, while experimenting and creating projects <br/>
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