// ============================================================================
// EDIT: PROJECT SHOWCASE
// Add a project by copying an object below. Put screenshots in
// public/images/projects/ and list their public paths in `images`.
// `github` and `demo` are optional; links appear only when supplied.
// ============================================================================
export interface Project {
  slug: string;
  title: string;
  summary: string;
  details: string;
  tech: string[];
  github?: string;
  demo?: string;
  image?: string;
  images?: string[];
  placeholder?: boolean;
}

// ADD / EDIT PROJECTS HERE — the first project is featured in the grid.
export const projects: Project[] = [
  {
    slug: "e-security",
    title: "E-SECURITY",
    summary: "An Android application with Firebase Authentication for account access.",
    details: "E-SECURITY is an Android application built with Kotlin and Jetpack Compose. It connects to Firebase Authentication and supports email-and-password registration, sign-in for existing users, and sign-out. The project demonstrates integrating an authentication service into an Android app.",
    tech: ["Kotlin", "Jetpack Compose", "Firebase Authentication"],
    github: "https://github.com/Combinates/E-SECURITY",
    placeholder: false
  },
  {
    slug: "gradepoint-redemption",
    title: "GradePoint Redemption",
    summary: "A Java Swing grade and rewards application for BSIT students.",
    details: "A single-file Java Swing desktop GUI application designed for BSIT students to enter their grades, convert academic performance into reward points, check Dean’s List eligibility, and redeem earned points for items or vouchers.",
    tech: ["Java", "Java Swing", "Desktop GUI"],
    image: "/images/projects/gradepoint-results.webp",
    images: ["/images/projects/gradepoint-entry.webp", "/images/projects/gradepoint-results.webp"],
    placeholder: false
  },
  {
    slug: "libradeskpro",
    title: "LibraDeskPro",
    summary: "A local desktop catalog manager for a personal book collection.",
    details: "LibraDeskPro functions as a local desktop CRUD (Create, Read, Update, Delete) catalog manager for tracking book titles, authors, borrowing statuses, and favorite markers backed by a plain-text CSV file.",
    tech: ["Java", "Desktop GUI", "CSV file handling"],
    image: "/images/projects/libradeskpro-dashboard.webp",
    images: ["/images/projects/libradeskpro-dashboard.webp", "/images/projects/libradeskpro-library.webp"],
    placeholder: false
  },
  {
    slug: "crossiancare",
    title: "CrossianCare",
    summary: "A school clinic web portal that brings campus infirmary information online.",
    details: "CrossianCare Web Portal is designed to bring the infirmary into the digital space. This website serves as a comprehensive platform where students can easily access health resources, view clinic schedules, and understand the medical services available to them on campus.",
    tech: ["Web Portal", "Frontend Development"],
    image: "/images/projects/crossiancare-home.webp",
    images: ["/images/projects/crossiancare-login.webp", "/images/projects/crossiancare-home.webp", "/images/projects/crossiancare-mobile-1.webp", "/images/projects/crossiancare-mobile-2.webp"],
    placeholder: false
  }
];
