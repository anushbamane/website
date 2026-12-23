//my skills should be here like projects and the certs i achieved 

import { meta, shopify, wazuh, tesla } from "../assets/images";
import {
    car,
    contact,
    css,
    estate,
    express,
    git,
    github,
    html,
    javascript,
    linkedin,
    mongodb,
    motion,
    mui,
    nextjs,
    nodejs,
    wazuh1,
    react,
    redux,
    sass,
    snapgram,
    summiz,
    tailwindcss,
    threads,
    typescript
} from "../assets/icons";

export const skills = [
    {
        imageUrl: css,
        name: "CSS",
        type: "Frontend",
    },
    {
        imageUrl: express,
        name: "Express",
        type: "Backend",
    },
    {
        imageUrl: git,
        name: "Git",
        type: "Version Control",
    },
    {
        imageUrl: github,
        name: "GitHub",
        type: "Version Control",
    },
    {
        imageUrl: html,
        name: "HTML",
        type: "Frontend",
    },
    {
        imageUrl: javascript,
        name: "JavaScript",
        type: "Frontend",
    },
    {
        imageUrl: mongodb,
        name: "MongoDB",
        type: "Database",
    },
    {
        imageUrl: motion,
        name: "Motion",
        type: "Animation",
    },
    {
        imageUrl: mui,
        name: "Material-UI",
        type: "Frontend",
    },
    {
        imageUrl: nextjs,
        name: "Next.js",
        type: "Frontend",
    },
    {
        imageUrl: nodejs,
        name: "Node.js",
        type: "Backend",
    },
    {
        imageUrl: react,
        name: "React",
        type: "Frontend",
    },
    {
        imageUrl: redux,
        name: "Redux",
        type: "State Management",
    },
    {
        imageUrl: sass,
        name: "Sass",
        type: "Frontend",
    },
    {
        imageUrl: tailwindcss,
        name: "Tailwind CSS",
        type: "Frontend",
    },
    {
        imageUrl: typescript,
        name: "TypeScript",
        type: "Frontend",
    }
];

export const experiences = [
    {
        title: "Security monitoring home lab",
        company_name: "Wazuh",
        icon: wazuh,
        iconBg: "#accbe1",
        date: "Sept 2026 - Oct 2027",
        points: [
            "Deployed and configured a Wazuh SIEM home lab with Windows and Linux endpoints.",
            "Monitored Windows security and Sysmon logs for suspicious activities.",
            "Created custom detection rules and alerts for security events.",
            "Implemented File Integrity Monitoring (FIM) to detect unauthorized changes.",
            "Configured Active Response for automated threat mitigation."
        ],
    },
    {
        title: "",
        company_name: "",
        icon: ,
        iconBg: "#fbc3bc",
        date: "",
        points: [
        
        ],
    },
    {
        title: "",
        company_name: "",
        icon: ,
        iconBg: "#b7e4c7",
        date: "",
        points: [
        
        ],
    },
    {
        title: "",
        company_name: "",
        icon: ,
        iconBg: "#a2d2ff",
        date: "",
        points: [
            
        ],
    },
];

export const socialLinks = [
    {
        name: 'Contact',
        iconUrl: contact,
        link: '/contact',
    },
    {
        name: 'GitHub',
        iconUrl: github,
        link: 'https://github.com/anushbamane',
    },
    {
        name: 'LinkedIn',
        iconUrl: linkedin,
        link: 'https://www.linkedin.com/in/anushbamane',
    }
];

export const projects = [
    {
        iconUrl: wazuh1,
        theme: 'btn-back-cyan',
        name: 'Wazuh Monitoring home lab',
        description: 'Built a home lab for monitoring Windows and Linux endpoints using Wazuh, enabling real-time security event detection and analysis.',
        link: 'https://github.com/anushbamane/soc-wazuh-home-lab/',
    },
    {
        iconUrl: threads,
        theme: 'btn-back-green',
        name: '2D Game Development',
        description: 'Created a 2d game using Godot engine, implementing game mechanics, physics, and inventory system to provide an engaging gaming experience.',
        link: 'https://github.com/adrianhajdin/threads',
    },
    {
        iconUrl: estate,
        theme: 'btn-back-blue',
        name: '3D Isometric Room',
        description: 'Designed and developed a 3D isometric room using Blender.',
        link: 'https://github.com/adrianhajdin/project_next13_car_showcase',
    },
    {
        iconUrl: snapgram,
        theme: 'btn-back-pink',
        name: 'Full Stack Instagram Clone',
        description: 'Built a complete clone of Instagram, allowing users to share photos and connect with friends in a familiar social media environment.',
        link: 'https://github.com/adrianhajdin/social_media_app',
    },
    {
        iconUrl: car,
        theme: 'btn-back-black',
        name: 'Real-Estate Application',
        description: 'Developed a web application for real estate listings, facilitating property searches and connecting buyers with sellers.',
        link: 'https://github.com/adrianhajdin/projects_realestate',
    },
    {
        iconUrl: summiz,
        theme: 'btn-back-yellow',
        name: 'AI Summarizer Application',
        description: 'App that leverages AI to automatically generate concise & informative summaries from lengthy text content, or blogs.',
        link: 'https://github.com/adrianhajdin/project_ai_summarizer',
    }
];