
import { wazuh } from "../assets/images";
import {
    contact,
    css,
    estate,
    git,
    github,
    html,
    javascript,
    linkedin,
    mongodb,
    wazuh1,
    threads,
    nmap
} from "../assets/icons";

export const skills = [
    {
        imageUrl: github,
        name: "GitHub",
        type: "Version Control",
    },
    {
        imageUrl: git,
        name: "Git",
        type: "Version Control",
    },
    {
        imageUrl: html,
        name: "HTML",
        type: "Frontend",
    },
    {
        imageUrl: css,
        name: "CSS",
        type: "Frontend",
    },
    {
        imageUrl: javascript,
        name: "JavaScript",
        type: "Frontend",
    },
    {
        imageUrl: nmap,
        name: "Nmap",
        type: "network reconnaissance",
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
        name: 'Wazuh SOC Home Lab',
        description: 'Built a Wazuh-based home SOC lab to monitor Windows 11 endpoint activity, collect and analyze security events, develop custom detection rules, and investigate suspicious activities using Sysmon and Windows Security logs. Documented four security investigations and mapped detections to MITRE ATT&CK.',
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