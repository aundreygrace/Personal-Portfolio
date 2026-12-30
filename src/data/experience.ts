import type { Certification, EducationEntry, ExperienceEntry } from "@/types/portfolio";

export const experience: readonly ExperienceEntry[] = [
    {
    id: "rez-wan-jaya",
    company: "UD. Rez Wan Jaya",
    role: "AI-Assisted Web Developer Intern",
    location: "Banjarmasinn, Indonesia (Remote)",
    startDate: "September 2026",
    endDate: "November 2026",
    stack: ["HTML", "CSS", "Javascript", "Google App Script", "Google Stitch"],
    responsibilities: [
      "Develop a responsive Javanese-themed digital wedding invitation website as a solo project, completing all 26 planned tasks across an 8-week iterative roadmap and deploying it to production on GitHub Pages with HTTPS.",
      "Architected a config-driven template engine (hydrateConfig() with 180+ data-config-* bindings and a single WEDDING_CONFIG source covering 16 data domains), allowing non-technical staff to update couple, event, gallery, and payment data without editing HTML or JavaScript.",
      "Refactored 166 hardcoded color and transition values into centralized CSS design tokens, leaving zero hardcoded values and 447 var() references, so the entire site can be re-themed from one file.",
      "Built a mobile-first layout with 4 breakpoints (640/768/1024/1280px) and 54 fluid clamp() typography rules, with zero horizontal overflow on 320–430px screens.",
      "Implemented a serverless guestbook with Google Apps Script and Google Sheets (POST/GET JSON), using AbortController to prevent race conditions and escapeHtml() sanitization against XSS, plus a collapsible digital envelope with a Clipboard API fallback.",
      "Ran 8 UAT scenarios on iOS Safari, Android Chrome, and desktop Chrome/Firefox/Edge (8/8 PASS, 0 critical bugs). Production Lighthouse scores: SEO 100, Accessibility 95, with 0 console errors and a Cumulative Layout Shift of 0.064.",
      "Resolved 5 bugs and audited 2 further vulnerability patterns, including adding the missing -webkit-backdrop-filter to 7 CSS rule pairs for Safari and shrinking the mobile navbar from about 459px to 297px to remove horizontal scrolling.",
      "Earned Grade A in all 6 competency modules, with a final score of 96.5/100 (Distinction) from the lead mentor.",
    ],
  },
  
  {
    id: "hexa-integra-mandiri",
    company: "CV. Hexa Integra Mandiri",
    role: "Software Developer Intern",
    location: "Sidoarjo, Indonesia",
    startDate: "September 2025",
    endDate: "February 2026",
    stack: ["PHP", "Laravel", "PostgreSQL", "RESTful APIs", "WordPress"],
    responsibilities: [
      "Developed backend features for CariArena, a production web-based sports venue booking platform supporting operations for 50+ sports venues.",
      "Designed and implemented a PostgreSQL database with 16 relational tables to support booking, transaction, venue, review, and user management workflows.",
      "Implemented authentication, email verification, and role-based access control (RBAC) to provide secure access across multiple user roles.",
      "Developed RESTful APIs and CRUD modules, enabling efficient frontend-backend integration and streamlined business operations.",
      "Led application deployment, performed database migrations, and conducted testing and production maintenance to ensure successful releases and system reliability.",
      "Worked with WordPress for website management and content updates during internship projects.",
    ],
  },
];

export const education: readonly EducationEntry[] = [
  {
    id: "smkn-1-mejayan",
    institution: "SMKN 1 Mejayan",
    program: "Software Engineering (Rekayasa Perangkat Lunak)",
    location: "Madiun, Indonesia",
    startDate: "July 2023",
    endDate: "May 2026",
  },
];

export const certifications: readonly Certification[] = [
  {
    id: "dicoding-web",
    issuer: "Dicoding Indonesia",
    name: "Belajar Dasar Pemrograman Web",
    issueDate: "October 2024",
    expiryDate: "October 2027",
    image: {
      src: "/certificates/dicoding-web.png",
      alt: "Dicoding certificate: Belajar Dasar Pemrograman Web",
      width: 1115,
      height: 794,
    },
    verifyHref: "https://dicoding.com/certificates/2VX344Y3NZYQ",
  },
  {
    id: "dicoding-js",
    issuer: "Dicoding Indonesia",
    name: "Belajar Dasar Pemrograman JavaScript",
    issueDate: "December 2024",
    expiryDate: "December 2027",
    image: {
      src: "/certificates/dicoding-js.png",
      alt: "Dicoding certificate: Belajar Dasar Pemrograman JavaScript",
      width: 1122,
      height: 789,
    },
    verifyHref: "https://dicoding.com/certificates/4EXGVEOYDXRL",
  },
  {
    id: "dicoding-ai",
    issuer: "Dicoding Indonesia",
    name: "Belajar Dasar AI",
    issueDate: "December 2024",
    expiryDate: "December 2027",
    image: {
      src: "/certificates/dicoding-ai.png",
      alt: "Dicoding certificate: Belajar Dasar AI",
      width: 1060,
      height: 714,
    },
    verifyHref: "https://dicoding.com/certificates/0LZ0RODWRP65",
  },
  {
    id: "bnsp-junior-programmer",
    issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
    name: "Junior Programmer",
    issueDate: "May 2026",
    expiryDate: "May 2029",
    image: {
      src: "/certificates/bnsp-jp.jpg",
      alt: "BNSP certificate: Junior Programmer",
      width: 1060,
      height: 714,
    },
    verifyHref: "https://drive.google.com/file/d/1JFYgefZjQetOt7B2MqAaJTK5yy94sD1z/view?usp=sharing"
  },
];
