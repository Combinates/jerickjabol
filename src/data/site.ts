// ============================================================================
// EDIT THIS FILE FIRST when updating your personal information.
// Profile image: replace /images/jerick-jabol.webp in public/images and keep
// the avatar path below, or change it to the new file path.
// ============================================================================

export type NavId = "home" | "about" | "skills" | "projects" | "certifications" | "contact";

export interface SiteConfig {
  name: string;
  nameParts: readonly [string, string];
  initials: string;
  role: string;
  tagline: string;
  intro: string;
  avatar?: string;
  email: string;
  socials: { github: string; linkedin?: string };
  about: {
    quote: string;
    paragraphs: string[];
    facts: { label: string; value: string }[];
  };
  nav: { id: NavId; label: string }[];
}

// EDIT: PERSONAL PROFILE + HOME CONTENT
export const site: SiteConfig = {
  name: "Jerick Jabol",
  nameParts: ["Jerick", "Jabol"],
  initials: "JJ",
  role: "IT Student · Aspiring Software Engineer",
  tagline: "Driven by curiosity. Defined by persistence. Built to create.",
  intro: "I’m an Information Technology student driven to turn curiosity into practical skills and ideas into meaningful software.",
  avatar: "/images/jerick-jabol.webp",

  // EDIT: PUBLIC CONTACT INFORMATION — phone number is intentionally not included.
  email: "Jerickjabol@gmail.com",
  socials: { github: "https://github.com/Combinates" },

  // EDIT: ABOUT ME COPY + QUICK FACTS
  about: {
    quote: "Passion gives me direction. Persistence keeps me moving.",
    paragraphs: [
      "I’m Jerick Jabol, a second-year Bachelor of Science in Information Technology student at Holy Cross of Davao College. I chose this path to pursue what I’m passionate about and to explore how technology can turn ideas into useful experiences.",
      "Outside the classroom, I enjoy video games and discovering how the technology behind the things I use works. I like learning by building, experimenting, and working through challenges one step at a time.",
      "I bring an unwavering sense of purpose, diligence, and a willingness to keep learning. My goal is to grow into a capable software engineer, create work I can be proud of, build a successful future, and have the opportunity to travel and experience more of the world."
    ],
    facts: [
      { label: "Studying", value: "BS Information Technology" },
      { label: "School", value: "Holy Cross of Davao College" },
      { label: "Year level", value: "2nd Year" },
      { label: "Started", value: "2025–2026" },
      { label: "Expected graduation", value: "2028–2029" },
      { label: "Location", value: "Davao City, Philippines" },
      { label: "Interests", value: "Software · Gaming · Travel" }
    ]
  },

  // EDIT: NAVIGATION — IDs must match section IDs in app/page.tsx.
  nav: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "certifications", label: "Certifications" },
    { id: "contact", label: "Contact" }
  ]
};

export const navIds = site.nav.map((n) => n.id);
