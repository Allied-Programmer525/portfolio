import { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: "flutter-ta",
    role: "Flutter Teaching Assistant",
    organization: "Diploma Engineering Program",
    location: "Rajkot, Gujarat",
    startDate: "2026",
    endDate: "Present",
    description:
      "Guiding diploma students through their first steps in Flutter development, from widget trees to state management.",
    points: [
      "Guided diploma students through Flutter fundamentals, from layout widgets to navigation.",
      "Conducted hands-on practical sessions covering state management, API integration, and Firebase.",
      "Mentored student projects end-to-end, from idea to a working, demo-ready app.",
      "Simplified complex concepts like reactive state and async programming for beginners.",
    ],
    tags: ["Flutter", "Mentoring", "Teaching", "Dart"],
  },
  {
    id: "data-analytics-intern",
    role: "Data Analytics Intern",
    organization: "Data Analytics Program",
    location: "Remote",
    startDate: "2026",
    endDate: "present",
    description:
      "Worked across the data pipeline — from cleaning raw datasets to building and evaluating prediction models.",
    points: [
      "Performed exploratory data analysis (EDA) to uncover patterns and data quality issues.",
      "Cleaned and preprocessed messy real-world datasets for downstream modeling.",
      "Built and evaluated machine learning models for prediction tasks, including a pollution trend predictor.",
      "Created clear visualizations to communicate findings to non-technical stakeholders.",
    ],
    tags: ["Python", "EDA", "Machine Learning", "Data Visualization"],
  },
  {
    id: "government-ai-project",
    role: "Developer — Government AI Initiative",
    organization: "AI Farmer Scheme Recommendation System",
    location: "Gujarat, India",
    startDate: "2026",
    endDate: "Present",
    description:
      "Contributing to a government-backed AI project that connects farmers with relevant welfare schemes.",
    points: [
      "Built recommendation logic that matches farmer profiles to applicable government schemes.",
      "Designed an accessible, low-friction UI for users with limited digital literacy.",
      "Collaborated with stakeholders to translate policy requirements into product features.",
    ],
    tags: ["AI/ML", "Flutter", "Public Sector"],
  },
];
