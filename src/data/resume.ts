import { getEngineeringLevel } from '../lib/level';
import type { SocialLink } from './site';

export type Resume = {
  name: string;
  headline: string;
  location?: string;
  email?: string;
  summary: string;
  experience: {
    role: string;
    org: string;
    start: string;
    end?: string;
    bullets: string[];
  }[];
  projects?: { name: string; url?: string; blurb: string }[];
  education: {
    school: string;
    degree: string;
    start?: string;
    end?: string;
  }[];
  skills: { group: string; items: string[] }[];
};

export const engineeringYears = getEngineeringLevel().years;

export const resume: Resume = {
  name: 'Justin Kim',
  headline: 'Lead Systems Engineer · Founder of moddo · PhD in Electrical Engineering',
  location: 'Toronto, Ontario, Canada',
  email: 'hi@jus.kim',
  summary:
    `Engineer who has been building things for over ${engineeringYears} years, working on medical devices, ultra-low-power IoT and RF front-ends. I lead hardware/software architecture, power-management firmware and RTOS driver development, and I hold a PhD in Electrical Engineering from the University of Toronto, where I co-designed power-efficient, scalable RFIC receivers. Outside of work I run @juskim on YouTube, sharing builds, prototypes and deep dives into the engineering process.`,
  experience: [
    {
      role: 'Founder',
      org: 'moddo inc.',
      start: 'Aug 2025',
      end: 'Present',
      bullets: [
        'Building modular computer peripherals, including the moddoMOUSE and the pinch Dev Board (10.9 × 10.5 mm Arduino-compatible SAMD11 board).',
        'Leading electronics, firmware and mechanical design through manufacturing and product launch.',
      ],
    },
    {
      role: 'Lead Systems Engineer',
      org: 'StarIC',
      start: 'Jun 2020',
      end: 'Present',
      bullets: [
        'Lead hardware embedded-systems design and PCB implementation for medical and IoT devices, from R&D and rapid prototyping to mass production.',
        'Lead the power-management subsystem and power-related firmware; develop peripheral drivers and libraries for RTOS.',
        'Systems include in-hospital and in-home drug delivery systems, Class 2 medical devices and non-drug therapeutic devices.',
        'Drive designs to FCC certification, IEC 60601/62304 and MISRA C compliance; write product specifications, requirements and validation test cases.',
        'Manage the team’s Jira/GitHub projects, support product management, and lead app development for testing BLE on IoT devices.',
      ],
    },
    {
      role: 'Lead Teaching Assistant and Engineering Manager',
      org: 'University of Toronto',
      start: '2017',
      end: '2021',
      bullets: [
        'Lead TA for MIE444 Mechatronics Principles (2017–2021): taught design methods for an autonomous robot that explores and localizes through a maze.',
        'Engineering Manager for APS112 and TA for ESC204: guided student teams through client design projects and an autonomous robot that charges a Tesla vehicle.',
      ],
    },
    {
      role: 'Systems Engineer (Intern)',
      org: 'Tenova',
      start: 'Jun 2014',
      end: 'Apr 2017',
      bullets: [
        'Built a metal-refinery monitoring system on an STM32F4 (C, FreeRTOS) with ADCs, DACs, Bluetooth/ANT and Ethernet, plus a Win32 C++ monitoring GUI.',
        'Created an ATmega88 + XBee wireless link between temperature-control workstations, monitored by a C++ terminal program.',
      ],
    },
    {
      role: 'Embedded Software Engineer',
      org: 'NBCircuits Inc. and Mako Invent',
      start: 'Aug 2014',
      end: 'Jun 2015',
      bullets: [
        'Wrote C firmware for an electronic lock, a PIC32 touch-screen module and a PIC18 sensor module.',
        'Designed prototype boards for a USB charging dock and a LiPo-powered heated pad with smart charging.',
      ],
    },
    {
      role: 'Systems Validation Engineer (PEY Intern)',
      org: 'AMD',
      start: 'May 2013',
      end: 'Aug 2014',
      bullets: [
        'Validated Kaveri and Mullins APUs and automated test cases with Ruby, VBScript and Batch.',
        'Created and led development of the Windows HCK automation framework used across AMD programs.',
      ],
    },
  ],
  projects: [
    {
      name: 'Quantized Analog RF Front-End (PhD)',
      blurb:
        'Co-designer and sole developer of a reconfigurable, power-efficient RFIC receiver in TSMC 65 nm. It achieved the lowest power for its noise figure and phase noise in a 2022 published comparison. Also built an automated calibration platform (motherboard PCB and MATLAB app).',
    },
    {
      name: 'mROBerTO swarm robot (MASc)',
      blurb:
        'Lead designer and sole developer of a 16 × 16 mm swarm-robotics platform, the smallest with rich sensing in a 2016 published comparison. It is modular and built from off-the-shelf parts.',
    },
    {
      name: 'moddo pinch Dev Board',
      url: 'https://moddo.io',
      blurb: 'One of the world’s smallest Arduino-compatible USB-C boards: a SAMD11 Cortex-M0+, an RGB LED and 12 GPIOs in 10.9 × 10.5 mm.',
    },
  ],
  education: [
    { school: 'University of Toronto', degree: 'PhD, Electrical and Electronics Engineering (RFIC receivers)', end: '2023' },
    { school: 'University of Toronto', degree: 'MASc, Mechatronics Engineering (swarm robotics)', end: '2017' },
    { school: 'University of Toronto', degree: 'BASc, Electrical and Electronics Engineering, minor in Robotics & Mechatronics', end: '2015' },
  ],
  skills: [
    { group: 'Hardware', items: ['Hardware design', 'Altium Designer', 'Analog circuit design', 'Analog semiconductors / RFIC', 'Integrated circuits', 'Microcontrollers'] },
    { group: 'Firmware & software', items: ['C', 'C++', 'RTOS / FreeRTOS', 'UART and peripheral drivers', 'MISRA C', 'MATLAB', 'Flutter'] },
    { group: 'Mechanical & product', items: ['SolidWorks', 'Medical device compliance (IEC 60601/62304, FCC)', 'Jira / GitHub project management'] },
  ],
};

type StoryPart = { text: string; href?: string; years?: boolean };

export const about = {
  title: 'About Me',
  description: 'The story, experience, projects, and tools of Justin Kim, engineer and creator behind juskim.',
  handle: '@juskim',
  headline: resume.headline.split(' · ')[0],
  location: 'Canada',
  portraitAlt: 'Justin Kim, pixel-art portrait',
  levelTitle: 'Since Sep 2009',
  levelSuffix: '· Years of Engineering',
  keys: 'W/S ↑↓ move · Enter select · Esc back',
  sections: [
    { label: 'Story', panel: 'story', help: 'A little about me' },
    { label: 'Quest Log', panel: 'quests', help: 'My journey as an engineer so far' },
    { label: 'Main Quests', panel: 'projects', help: 'Projects that shaped my journey' },
    { label: 'Training', panel: 'training', help: 'Over a decade of grinding XP' },
    { label: 'Toolbox', panel: 'toolbox', help: 'Tools I never leave behind' },
  ],
  back: { label: 'Back', help: 'Back to the main menu (Esc)' },
  socials: [
    { name: 'GitHub', href: 'https://github.com/jus-kim', icon: 'github' },
    { name: 'YouTube', href: 'https://www.youtube.com/@juskim', icon: 'youtube' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/juskim/', icon: 'linkedin' },
    { name: 'hi@jus.kim', href: 'mailto:hi@jus.kim', icon: 'email' },
  ] satisfies SocialLink[],
  story: [
    [{ text: "Hey! I'm Justin, but you probably know me as juskim." }],
    [
      { text: "I'm an engineer and creator who enjoys turning random ideas into real things. I've been tinkering with electronics for over " },
      { text: String(engineeringYears), years: true },
      { text: " years, and I'm always looking for something new to design, build, or experiment with." },
    ],
    [
      { text: 'I also run the ' },
      { text: '@juskim', href: 'https://www.youtube.com/@juskim' },
      { text: ' YouTube channel, where I share my projects and engineering adventures through my videos.' },
    ],
  ] satisfies StoryPart[][],
  experience: [
    { role: 'Founder', org: 'moddo inc.', years: '2025 – now', blurb: 'Designing and developing modular hardware for makers and gaming enthusiasts' },
    { role: 'Lead Systems Engineer', org: 'StarIC', years: '2020 – now', blurb: 'System architecture, ASIC integration, and hardware and firmware development' },
    { role: 'Lead TA & Engineering Manager', org: 'University of Toronto', years: '2017 – 2021', blurb: 'Teaching mechatronics and mentoring students in autonomous robotics' },
    { role: 'Systems Validation Engineer', org: 'AMD', years: '2013 – 2014', blurb: 'APU validation and automated system-level testing' },
    { role: 'Engineering Intern', org: 'Tenova, NBCircuits, Mako Invent', years: '2014 – 2017', blurb: 'Early engineering experience across multiple industries' },
  ],
  projects: [
    { name: 'moddoMOUSE', icon: 'mouse', linkLabel: 'moddo.io', url: 'https://moddo.io/products/moddomouse-pcb-kit', blurb: 'A modular gaming mouse platform for designing and building your own custom mouse' },
    { name: 'pinch Dev Board', icon: 'board', linkLabel: 'moddo.io', url: 'https://moddo.io/collections/pinch', blurb: 'The world’s smallest ARM Arduino-compatible development board, measuring just 10.9 mm × 10.5 mm' },
    { name: 'Quantized Analog RF Front-End', icon: 'antenna', linkLabel: 'PhD', url: 'https://utoronto.scholaris.ca/items/02cf8df5-e247-4532-899a-b20105c778fd', blurb: 'A reconfigurable, ultra-low-power RF receiver chip designed in 65 nm CMOS' },
    { name: 'mROBerTO Swarm Robotics', icon: 'robot', linkLabel: 'MASc', url: 'https://utoronto.scholaris.ca/items/b41be0a2-3376-4349-9fb4-ead023463e38', blurb: 'A tiny 16 × 16 mm footprint modular robot designed for swarm robotics research' },
  ],
  education: [
    { degree: 'PhD, Electrical and Electronics Engineering', school: 'University of Toronto', year: '2023', blurb: 'Research in RFIC Receivers', color: 'red', level: 3, rating: 'Summon, level 3 of 3' },
    { degree: 'MASc, Mechatronics Engineering', school: 'University of Toronto', year: '2017', blurb: 'Research in Swarm Robotics', color: 'blue', level: 2, rating: 'Support, level 2 of 3' },
    { degree: 'BASc, Electrical and Electronics Engineering', school: 'University of Toronto', year: '2015', blurb: 'Minor in Robotics & Mechatronics', color: 'green', level: 1, rating: 'Magic, level 1 of 3' },
  ],
  toolbox: [
    { group: 'Electronics & IC Design', icon: 'chip', items: ['Altium Designer', 'KiCad', 'LTspice', 'Cadence'] },
    { group: 'Firmware & Software', icon: 'terminal', items: ['Zephyr / FreeRTOS', 'Arduino', 'Claude / Codex', 'Git'] },
    { group: 'Mechanical & Fabrication', icon: 'gear', items: ['SolidWorks', 'FreeCAD', 'Bambu Studio'] },
    { group: 'Simulation & Media', icon: 'scope', items: ['MATLAB / Simulink', 'DaVinci Resolve', 'OBS Studio'] },
  ],
};
