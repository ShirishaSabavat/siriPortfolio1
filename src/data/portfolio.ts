import type { Experience, Project, Skill, SocialLink } from "@/types/portfolio";

export const profile = {
  name: "Shirisha Sabavat",
  title: "Frontend Developer",
  tagline:
    "Senior frontend engineer building performant, user-centered products with React.js and Next.js.",
  summary:
    "Highly skilled and results-driven frontend developer with 5+ years of experience in React.js ecosystems. I focus on scalable architecture, reusable design systems, and measurable product impact across admin and customer-facing applications.",
  yearsOfExperience: "5+ years",
  email: "shirisha660@gmail.com",
  phone: "+91-8522040722",
  location: "Hyderabad, India",
  resumePath: "/Siri_FE.pdf"
};

export const keyStrengths = [
  "High-performance UI engineering with React.js and Next.js",
  "Scalable component architecture and design system development",
  "Cross-functional collaboration with product and backend teams",
  "Reliable API integration using REST and GraphQL",
  "Quality-first development with testing and linting standards"
];

export const skills: Skill[] = [
  { name: "React.js", level: 95, category: "Frontend" },
  { name: "Next.js", level: 90, category: "Frontend" },
  { name: "JavaScript", level: 92, category: "Frontend" },
  { name: "TypeScript", level: 88, category: "Frontend" },
  { name: "CSS", level: 90, category: "Styling" },
  { name: "SCSS", level: 78, category: "Styling" },
  { name: "Tailwind CSS", level: 89, category: "Styling" },
  { name: "Git / GitHub", level: 90, category: "Tools" },
  { name: "Docker", level: 60, category: "Tools" }
];

export const projects: Project[] = [
  {
    title: "Merlion Cruise Platform",
    description:
      "Led frontend delivery for a cruise management platform with a scalable React architecture and GraphQL-powered data layers.",
    techStack: ["React.js", "GraphQL", "TypeScript", "Design System"],
    features: [
      "Built reusable components and theming system",
      "Delivered onboarding, scheduling, and dashboard modules",
      "Improved UI consistency and reduced development effort",
      "Supported team leadership with code reviews and best practices"
    ]
  },
  {
    title: "Yatribiz Admin Panel",
    description:
      "Engineered a modular admin platform for operations, billing, drivers, and payment workflows.",
    techStack: ["React.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    features: [
      "Developed modular, reusable UI components",
      "Built responsive dashboards for operational insights",
      "Automated invoice generation and communication workflows",
      "Improved system usability and internal team efficiency"
    ]
  },
  {
    title: "TLQ Corporate Dashboard",
    description:
      "Spearheaded a Next.js dashboard platform to streamline business workflows and improve admin productivity.",
    techStack: ["Next.js", "TypeScript", "Dashboard UI"],
    features: [
      "Implemented responsive interfaces for business operations",
      "Integrated third-party tools for enhanced functionality",
      "Collaborated on seamless backend service integration",
      "Delivered high-performance data visualization views"
    ]
  },
  {
    title: "Everest Fleet Tech Tool",
    description:
      "Contributed to a customer-facing fleet platform with multi-team dashboards and SSO-based access.",
    techStack: ["React.js", "JavaScript", "Dashboard Systems"],
    features: [
      "Built operations, accounts, and hiring dashboards",
      "Implemented driver hiring and user authentication flows",
      "Improved maintainability through architecture refinements",
      "Enhanced data management for vehicles, users, and agents"
    ]
  }
];

export const experiences: Experience[] = [
  {
    company: "Integrated Soft Technologies",
    role: "Senior Frontend Developer",
    location: "Hyderabad",
    duration: "Aug 2025 - Mar 2026",
    achievements: [
      "Optimized Merlion Cruise Admin platform performance and scalability.",
      "Reduced frontend bugs through proactive fixes and architecture improvements.",
      "Partnered with product and backend teams for user-focused delivery.",
      "Refactored project structure for faster and safer feature development."
    ]
  },
  {
    company: "Atra Phygital Pvt. Ltd.",
    role: "Frontend Developer",
    location: "Mumbai",
    duration: "Apr 2021 - May 2025",
    achievements: [
      "Developed and maintained Everest Fleet Tech Tool for customer-facing operations.",
      "Resolved critical frontend issues that improved platform stability.",
      "Implemented feature enhancements based on customer and stakeholder feedback.",
      "Improved scalability and long-term maintainability of the codebase."
    ]
  }
];

export const socialLinks: SocialLink[] = [
  { label: "LinkedIn", url: "https://linkedin.com/in/shirisha-s-692b47170" },
  { label: "GitHub", url: "https://github.com/" }
];
