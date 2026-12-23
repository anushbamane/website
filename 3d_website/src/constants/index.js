//my skills should be here like projects and the certs i achieved 

import { wazuh } from "../assets/images";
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
        date: "Sept 2026 - Present",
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
        iconBg: "#fbc3bc",
        date: "",
        points: [
        
        ],
    },
    {
        title: "",
        company_name: "", 
        iconBg: "#b7e4c7",
        date: "",
        points: [
        
        ],
    },
    {
        title: "",
        company_name: "",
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
        description: 'Built a home SOC lab using Wazuh to monitor Windows and Linux endpoints, investigate security events, implement custom detection rules, and perform security monitoring.',
        link: 'https://github.com/anushbamane/soc-wazuh-home-lab/',
    },
    {
        iconUrl: threads,
        theme: 'btn-back-green',
        name: 'Rage Parkour — 2D Game',
        description: 'Developed a 2D platformer using Godot and GDScript, implementing pause functionality, screen transitions, and parallax scrolling.',
        link: '',
    },
    {
        iconUrl: estate,
        theme: 'btn-back-blue',
        name: '3D Isometric Room',
        description: 'Created an isometric living and workspace environment in Blender using 3D scene composition and assets.',
        link: '',
    }
];