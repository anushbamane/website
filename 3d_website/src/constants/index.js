
import { wazuh } from "../assets/images";
import {
    contact,
    css,
    git,
    github,
    html,
    javascript,
    linkedin,
    wazuh1,
    godot,
    blender,

    // Cybersecurity icons
    burpsuite,
    fim,
    gobuster,
    incident,
    john,
    linux,
    loganalysis,
    metasploit,
    mitre,
    networkrecon,
    nmap,
    snort,
    splunk,
    sysmon,
    windows11,
    wireshark
} from "../assets/icons";

export const skills = [
    // Security Operations
    { imageUrl: wazuh, name: "Wazuh SIEM", type: "Security Operations" },
    { imageUrl: splunk, name: "Splunk", type: "Security Operations" },
    { imageUrl: loganalysis, name: "Log Analysis", type: "Security Operations" },
    { imageUrl: incident, name: "Incident Investigation", type: "Security Operations" },
    { imageUrl: mitre, name: "MITRE ATT&CK", type: "Security Operations" },

    // Network Security
    { imageUrl: nmap, name: "Nmap", type: "Network Security" },
    { imageUrl: wireshark, name: "Wireshark", type: "Network Security" },
    { imageUrl: snort, name: "Snort", type: "Network Security" },
    { imageUrl: networkrecon, name: "Network Reconnaissance", type: "Network Security" },

    // Endpoint Security
    { imageUrl: linux, name: "Linux", type: "Endpoint Security" },
    { imageUrl: windows11, name: "Windows Security", type: "Endpoint Security" },
    { imageUrl: sysmon, name: "Sysmon", type: "Endpoint Security" },
    { imageUrl: fim, name: "File Integrity Monitoring", type: "Endpoint Security" },

    // Security Tools
    { imageUrl: metasploit, name: "Metasploit", type: "Security Tools" },
    { imageUrl: gobuster, name: "Gobuster", type: "Security Tools" },
    { imageUrl: john, name: "John the Ripper", type: "Security Tools" },
    { imageUrl: burpsuite, name: "Burp Suite (Basic)", type: "Security Tools" },

    // Development
    { imageUrl: github, name: "GitHub", type: "Development" },
    { imageUrl: git, name: "Git", type: "Development" },
    { imageUrl: html, name: "HTML", type: "Development" },
    { imageUrl: css, name: "CSS", type: "Development" },
    { imageUrl: javascript, name: "JavaScript", type: "Development" },
    { imageUrl: godot, name: "Godot", type: "Development" },
    { imageUrl: blender, name: "Blender", type: "Development" },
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
        title: "3D Isometric Room",
        company_name: "Blender - Personal Project",
        icon: blender,
        iconBg: "#a2d2ff",
        date: "Apr 2026",
        points: [
            "Created a 3D isometric living and workspace environment using Blender.",
            "Worked with 3D modelling, mesh editing, and object placement to build the scene.",
            "Experimented with lighting techniques to enhance the atmosphere, depth, and visual presentation.",
            "Combined individual 3D assets through scene composition to create a cohesive environment."
            ],
    },
    {
        title: "2D Game Development",
        company_name: "Rage Parkour",
        icon: godot,
        iconBg: "#b7e4c7",
        date: "May 2025",
        points: [
            "Developed a 2D platformer using Godot and GDScript.",
            "Implemented pause functionality and screen transitions.",
            "Created parallax scrolling to add depth and movement to the game environment.",
            "Practised structuring game scenes and implementing gameplay features."
        ],
    },
    {
        title: "2D Game Development",
        company_name: "Knight Quest",
        icon: godot,
        iconBg: "#fbc3bc",
        date: "Feb 2025",
        points: [
            "Developed my first 2D game using Godot, learning the fundamentals of game development through hands-on experimentation.",
            "Implemented background music and proximity-based audio, where sound volume changes depending on the player's distance from an audio source.",
            "Worked with Godot's scenes, nodes, and scripting to understand how different game elements interact.",
            "Gained practical experience working with game scenes, nodes, assets, and audio within Godot."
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
        iconUrl: godot,
        theme: 'btn-back-yellow',
        name: 'Rage Parkour — 2D Game',
        description: 'Developed a 2D platformer using Godot and GDScript, implementing pause functionality, screen transitions, and parallax scrolling.',
        link: 'https://github.com/anushbamane/rage-parkour-game',
    },
    {
        iconUrl: blender,
        theme: 'btn-back-blue',
        name: '3D Isometric Room',
        description: 'Created an isometric living and workspace environment in Blender using 3D scene composition and assets.',
        link: 'https://github.com/anushbamane/blender-3d-isometric-room',
    }
];