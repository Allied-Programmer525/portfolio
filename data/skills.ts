import { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    category: "Frontend",
    icon: "Layout",
    skills: [
      { name: "HTML5 & CSS3", level: 85 },
      { name: "JavaScript", level: 80 },
      { name: "React", level: 70 },
      { name: "Tailwind CSS", level: 80 },
    ],
  },
  {
    id: "flutter",
    category: "Flutter & Mobile",
    icon: "Smartphone",
    skills: [
      { name: "Flutter", level: 92 },
      { name: "Dart", level: 90 },
      { name: "GetX", level: 85 },
      { name: "Provider / Riverpod", level: 78 },
      { name: "Firebase", level: 80 },
    ],
  },
  {
    id: "backend",
    category: "Backend",
    icon: "Server",
    skills: [
      { name: "Node.js", level: 65 },
      { name: "REST APIs", level: 78 },
      { name: "PHP", level: 60 },
    ],
  },
  {
    id: "ml",
    category: "Machine Learning",
    icon: "BrainCircuit",
    skills: [
      { name: "Python", level: 85 },
      { name: "Scikit-learn", level: 75 },
      { name: "TensorFlow", level: 65 },
      { name: "Pandas / NumPy", level: 82 },
    ],
  },
  {
    id: "data",
    category: "Data Analytics",
    icon: "BarChart3",
    skills: [
      { name: "Exploratory Data Analysis", level: 82 },
      { name: "Data Cleaning", level: 85 },
      { name: "Data Visualization", level: 78 },
      { name: "Power BI", level: 60 },
    ],
  },
  {
    id: "databases",
    category: "Databases",
    icon: "Database",
    skills: [
      { name: "Firebase Firestore", level: 82 },
      { name: "MySQL", level: 72 },
      { name: "SQLite", level: 75 },
    ],
  },
  {
    id: "cloud",
    category: "Cloud & DevOps",
    icon: "Cloud",
    skills: [
      { name: "Firebase", level: 82 },
      { name: "Vercel", level: 75 },
      { name: "Git & GitHub", level: 88 },
    ],
  },
  {
    id: "tools",
    category: "Tools",
    icon: "Wrench",
    skills: [
      { name: "VS Code", level: 92 },
      { name: "Android Studio", level: 80 },
      { name: "Figma", level: 68 },
      { name: "Postman", level: 75 },
    ],
  },
  {
    id: "languages",
    category: "Languages",
    icon: "Code2",
    skills: [
      { name: "Dart", level: 90 },
      { name: "Python", level: 85 },
      { name: "JavaScript / TypeScript", level: 75 },
      { name: "C / C++", level: 70 },
      { name: "SQL", level: 75 },
    ],
  },
  {
    id: "soft",
    category: "Soft Skills",
    icon: "Users",
    skills: [
      { name: "Mentoring & Teaching", level: 90 },
      { name: "Problem Solving", level: 88 },
      { name: "Communication", level: 85 },
      { name: "Team Collaboration", level: 85 },
    ],
  },
];
