import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaGit,
  FaDocker,
  FaFigma,
  FaGithub,
  FaPython,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiPostman,
  SiMongodb,
  SiExpress,
  SiNextdotjs,
} from "react-icons/si";

const SKILLS = {
  Frontend: [
    { name: "HTML", level: 90, icon: FaHtml5 },
    { name: "CSS", level: 85, icon: FaCss3Alt },
    { name: "JavaScript", level: 80, icon: FaJs },
    { name: "React", level: 75, icon: FaReact },
    { name: "Next.js", level: 70, icon: SiNextdotjs },
    { name: "Tailwind CSS", level: 80, icon: SiTailwindcss },
  ],
  Backend: [
    { name: "Node.js", level: 70, icon: FaNodeJs },
    { name: "Express.js", level: 65, icon: SiExpress },
    { name: "MongoDB", level: 60, icon: SiMongodb },
    { name: "Python", level: 65, icon: FaPython },
  ],
  Tools: [
    { name: "Git", level: 85, icon: FaGit },
    { name: "GitHub", level: 90, icon: FaGithub },
    { name: "VSCode", level: 90, icon: FaGit },
    { name: "Figma", level: 70, icon: FaFigma },
    { name: "Postman", level: 70, icon: SiPostman },
    { name: "Docker", level: 60, icon: FaDocker },
  ],
};

export default SKILLS;
