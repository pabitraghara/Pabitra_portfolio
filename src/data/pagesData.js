// Metadata for the dedicated portfolio pages (SUP-1011).
// `description` is used for the page intro, the <meta name="description">
// tag and the "Explore" cards on the home page.
export const pages = [
  {
    path: "/about",
    label: "About",
    eyebrow: "// about",
    title: "About Me",
    description:
      "Learn more about Pabitra Ghara, a passionate Full Stack Developer focused on building modern, scalable, and user-friendly web applications.",
  },
  {
    path: "/experience",
    label: "Experience",
    eyebrow: "// experience",
    title: "Experience",
    description:
      "Explore my professional experience, roles, responsibilities, and the technologies I’ve worked with throughout my software development journey.",
  },
  {
    path: "/projects",
    label: "Projects",
    eyebrow: "// projects",
    title: "Projects",
    description:
      "Explore my featured projects, including full-stack applications and web solutions built with modern technologies and best development practices.",
  },
  {
    path: "/skills",
    label: "Skills",
    eyebrow: "// skills",
    title: "Skills",
    description:
      "Discover my technical skills and expertise across frontend, backend, databases, frameworks, and development tools.",
  },
];

export const SITE_TITLE = "Pabitra Ghara – Full Stack Developer";
export const SITE_DESCRIPTION = "Pabitra Ghara – Full Stack Developer portfolio";

export const getPage = (path) => pages.find((p) => p.path === path);
