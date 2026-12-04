// ============================================================================
// EDIT: TECHNICAL SKILLS
// These are technologies used in coursework and personal projects. Keep the
// list honest; remove anything you have not personally tried. Add icons to
// src/components/TechIcon.tsx if you introduce a new icon key.
// ============================================================================
export type IconKey = "typescript" | "javascript" | "python" | "java" | "cplusplus" | "nextjs" | "github";
export interface Skill { name: string; icon?: IconKey; }
export interface SkillCategory { title: string; skills: Skill[]; }

export const skillCategories: SkillCategory[] = [
  { title: "Programming Languages", skills: [
    { name: "C++", icon: "cplusplus" }, { name: "Python", icon: "python" },
    { name: "JavaScript", icon: "javascript" }, { name: "Java", icon: "java" }
  ]},
  { title: "Web Development", skills: [
    { name: "HTML" }, { name: "CSS" }, { name: "React" }, { name: "Next.js", icon: "nextjs" }
  ]},
  { title: "Android & Backend", skills: [
    { name: "Kotlin" }, { name: "Jetpack Compose" }, { name: "Firebase Authentication" }
  ]},
  { title: "Tools & Desktop", skills: [
    { name: "Java Swing" }, { name: "Git" }, { name: "GitHub", icon: "github" },
    { name: "Visual Studio Code" }, { name: "Android Studio" }, { name: "CSV file handling" }
  ]}
];
