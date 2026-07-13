import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "ai-farmer-scheme",
    title: "AI Farmer Scheme Recommendation System",
    description:
      "A government-backed AI platform that recommends relevant agricultural schemes to farmers based on their profile and land data.",
    longDescription:
      "Built as part of a government AI initiative, this system collects a farmer's profile, land size, crop type, and region, then uses a recommendation model to surface the most relevant government schemes and subsidies. The goal was accessibility: a simple interface in front of a genuinely useful matching engine, designed for users who may not be tech-savvy.",
    image: "/assets/projects/ai-farmer-scheme.svg",
    category: "AI/ML",
    tags: ["Python", "Machine Learning", "Flutter", "Government Project"],
    githubUrl: "https://github.com/Allied-Programmer525",
    liveUrl: "",
    featured: true,
    year: "2025",
  },
  {
    id: "darshan-ums",
    title: "Darshan University UMS Portal",
    description:
      "A University Management System portal streamlining student records, attendance, and academic workflows.",
    longDescription:
      "A full-featured University Management System built to digitize student records, attendance tracking, and academic workflows for Darshan University. Focused on a clean admin experience and reliable data handling for staff and students alike.",
    image: "/assets/projects/darshan-ums.svg",
    category: "Web",
    tags: ["Web App", "Database Design", "UMS"],
    githubUrl: "https://github.com/Allied-Programmer525",
    liveUrl: "",
    featured: true,
    year: "2024",
  },
  {
    id: "flutter-notes",
    title: "Flutter Notes App",
    description:
      "A minimalist, offline-first notes app with rich text, tags, and local persistence.",
    longDescription:
      "A clean, offline-first notes application built with Flutter. Supports rich-text notes, color tags, search, and local persistence via SQLite, with a focus on speed and a distraction-free writing experience.",
    image: "/assets/projects/flutter-notes.svg",
    category: "Flutter",
    tags: ["Flutter", "SQLite", "State Management"],
    githubUrl: "https://github.com/Allied-Programmer525",
    liveUrl: "",
    featured: true,
    year: "2024",
  },
  {
    id: "password-manager",
    title: "Password Manager",
    description:
      "A secure, encrypted password manager app with biometric authentication.",
    longDescription:
      "A Flutter-based password manager that stores credentials with local encryption and supports biometric unlock. Built to explore secure storage practices and authentication flows on mobile.",
    image: "/assets/projects/password-manager.svg",
    category: "Flutter",
    tags: ["Flutter", "Security", "Encryption"],
    githubUrl: "https://github.com/Allied-Programmer525",
    liveUrl: "",
    featured: false,
    year: "2024",
  },
  {
    id: "todo-getx",
    title: "Todo App using GetX",
    description:
      "A performant task manager built with Flutter and the GetX state management library.",
    longDescription:
      "A task management app demonstrating GetX for state management, dependency injection, and route management in Flutter — built to keep the codebase lean while staying reactive.",
    image: "/assets/projects/todo-getx.svg",
    category: "Flutter",
    tags: ["Flutter", "GetX", "State Management"],
    githubUrl: "https://github.com/Allied-Programmer525",
    liveUrl: "",
    featured: false,
    year: "2023",
  },
  {
    id: "pollution-prediction",
    title: "Pollution Prediction",
    description:
      "A machine learning model predicting air quality index trends from historical pollution data.",
    longDescription:
      "An ML project that analyzes historical air quality data to predict short-term pollution trends. Involved data cleaning, feature engineering, and comparing regression models for accuracy.",
    image: "/assets/projects/pollution-prediction.svg",
    category: "Data Analytics",
    tags: ["Python", "Machine Learning", "Data Analytics"],
    githubUrl: "https://github.com/Allied-Programmer525",
    liveUrl: "",
    featured: true,
    year: "2024",
  },
  {
    id: "movie-app",
    title: "Movie App",
    description:
      "A movie discovery app with search, trailers, and watchlists powered by a public movie API.",
    longDescription:
      "A Flutter movie discovery app that consumes a public movie database API to display trending titles, trailers, and details, with a personal watchlist feature stored locally.",
    image: "/assets/projects/movie-app.svg",
    category: "Flutter",
    tags: ["Flutter", "REST API", "UI/UX"],
    githubUrl: "https://github.com/Allied-Programmer525",
    liveUrl: "",
    featured: false,
    year: "2023",
  },
  {
    id: "employee-directory",
    title: "Employee Directory",
    description:
      "A searchable employee directory app with department filters and profile cards.",
    longDescription:
      "An internal-tool style Flutter app for browsing an organization's employee directory, with search, department filters, and detailed profile views.",
    image: "/assets/projects/employee-directory.svg",
    category: "Flutter",
    tags: ["Flutter", "CRUD", "UI/UX"],
    githubUrl: "https://github.com/Allied-Programmer525",
    liveUrl: "",
    featured: false,
    year: "2023",
  },
  {
    id: "student-management",
    title: "Student Management System",
    description:
      "A system for managing student records, grades, and attendance with role-based access.",
    longDescription:
      "A student management system supporting role-based access for admins, teachers, and students, covering records, grades, and attendance in a single dashboard.",
    image: "/assets/projects/student-management.svg",
    category: "Full Stack",
    tags: ["Full Stack", "Database Design", "Auth"],
    githubUrl: "https://github.com/Allied-Programmer525",
    liveUrl: "",
    featured: false,
    year: "2023",
  },
];

export const projectCategories = [
  "All",
  "AI/ML",
  "Flutter",
  "Web",
  "Data Analytics",
  "Full Stack",
] as const;
