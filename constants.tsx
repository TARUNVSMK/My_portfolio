
import { Project, SkillCategory, Achievement, Education, Language } from './types';

export const PERSONAL_INFO = {
  name: "Vegi Tarun",
  fullName: "VEGI TARUN VENKATA SIVA MANI KUMAR",
  title: "Full Stack Web Developer",
  tagline: "Turning clean code into scalable products.",
  about: "Aspiring Full Stack Developer with strong fundamentals in Data Structures and Algorithms, frontend frameworks like React.js, and backend logic using Node.js and Python. Built and deployed multiple web apps showcasing dynamic UIs and backend integration. Skilled in solving DSA problems on platforms like LeetCode and GitHub. Seeking an entry-level developer position to contribute to scalable web projects and grow with a high-impact tech team.",
  location: "Munagapaka, Andhra Pradesh, India",
  email: "vtarunvsmk@gmail.com",
  phone: "+91 7671069068",
  github: "https://github.com/TARUNVSMK",
  linkedin: "https://www.linkedin.com/in/vtarunvsmk",
  twitter: "https://twitter.com/vtarunvsmk",
  resumeUrl: "https://drive.google.com/file/d/1tlqBMNqMjhGPTB4PKsVRfXvGHfHW_-6O/view?usp=sharing" // Replace with actual PDF link
};

export const EDUCATION: Education[] = [
  {
    degree: "B.Tech in Computer Science Engineering",
    institution: "Parul University",
    location: "Vadodara, Gujarat, India",
    duration: "2023 - Present",
    cgpa: "7.72",
    description: "Specializing in software engineering and web technologies."
  },
  {
    degree: "Diploma in Electronics And Communication Engineering (ECE)",
    institution: "RGRP Collage",
    location: "Kasimkota, Visakhapatnam, Andhra Pradesh",
    duration: "2020 - 2023",
    cgpa: "7.77",
    description: "Focused on electronic systems and foundational engineering."
  },
  {
    degree: "SSC - 10Th Standard",
    institution: "AP MODEL SCHOOL",
    location: "Patipalli, Visakhapatnam, Andhra Pradesh",
    duration: "2019 - 2020",
    cgpa: "8.07",
    description: "Secondary School Certificate."
  }
];

export const SKILLS: SkillCategory[] = [
  {
    category: "Programming & DSA",
    items: ["JavaScript", "Python", "C++", "Data Structures", "Algorithms"]
  },
  {
    category: "Frontend",
    items: ["HTML5", "CSS3", "React.js", "Bootstrap", "Responsive Web Design"]
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js"]
  },
  {
    category: "Databases",
    items: ["MongoDB", "SQLite", "SQL"]
  },
  {
    category: "Tools & Design",
    items: ["Git", "GitHub", "VS Code", "Postman", "Figma", "Photoshop", "Canva"]
  },
  {
    category: "Version Control",
    items: ["Git", "GitHub"]
  }
];

export const SOFT_SKILLS = [
  "Fast Learner", 
  "Team Collaboration", 
  "Problem Solving", 
  "Adaptability"
];

export const PROJECTS: Project[] = [
  {
    title: "User Website with Basic ML",
    description: "Developed a user-data website with validation and duplicate detection. Applied simple ML / logic to identify existing users.",
    impact: "Applied simple ML / logic to identify existing users.",
    tech: ["HTML", "CSS", "JavaScript", "Python"],
    github: "https://github.com/TARUNVSMK"
  },
  {
    title: "Portfolio Website",
    description: "Created a personal portfolio to showcase projects and skills. Responsive design with GitHub and LinkedIn integration.",
    impact: "Responsive design with GitHub and LinkedIn integration.",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    github: "https://github.com/TARUNVSMK"
  },
  {
    title: "To-Do List Website",
    description: "Built a responsive to-do app with create, edit, delete features. Data persistence using browser localStorage.",
    impact: "Data persistence using browser localStorage.",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    github: "https://github.com/TARUNVSMK"
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "LeetCode & HackerRank",
    count: "100+",
    description: "DSA problems solved"
  },
  {
    title: "GitHub Web Projects",
    count: "10+",
    description: "Created and maintained"
  },
  {
    title: "Hackathons",
    count: "Participant",
    description: "University coding challenges"
  }
];

export const LANGUAGES: Language[] = [
  { name: "Telugu", proficiency: "Native" },
  { name: "English", proficiency: "Fluent" },
  { name: "Hindi", proficiency: "Conversational" }
];
