/* ==========================================================================
   PROFILE — name, intro, links, "About" content and settings.
   Edit the values below; the whole page updates automatically.
   Tip: text values may contain simple HTML like <strong>bold</strong>.
   ========================================================================== */
window.PORTFOLIO = window.PORTFOLIO || {};

PORTFOLIO.profile = {
  firstName: "Om",
  lastName: "Bhutkar",
  initials: "OB",

  // Rotating lines typed in the hero (plain text, no HTML)
  roles: [
    "AI/ML Engineer",
    "Generative AI Developer"
  ],

  // ---- Home page ----
  // Small pills above your name
  heroTags: ["pune, in · ist (utc+5:30)", "ai · ml · generative ai"],
  // Bold line under your name (hl-1 / hl-2 / hl-3 = accent colours)
  tagline: "I build <span class=\"hl-1\">machine learning</span>, <span class=\"hl-2\">generative AI</span> and <span class=\"hl-3\">LLM-powered</span> systems.",

  // Terminal window on the right side of the home page.
  // Each command types out, then its output appears.
  //   out: "text" or ["line 1", "line 2"]   list: ["folder/", ...]   status: "text" (green dot)
  heroTerminal: {
    title: "om@portfolio: ~",
    commands: [
      { cmd: "whoami",       out: "Om Bhutkar" },
      { cmd: "cat role.txt", out: "AI/ML Engineer @ Perscitus Solutions" },
      { cmd: "ls skills/",   list: ["genai/", "llms-rag/", "ml-dl/", "agentic-ai/"] },
      { cmd: "echo $STATUS", status: "Open to full-time roles" }
    ]
  },
  // Paragraphs under the bold line
  intro: [
    "I'm a Computer Engineering graduate from MIT Academy of Engineering, Pune, and a Trainee AI/ML Engineer at Perscitus Solutions. Most of my work is in Python — LLM pipelines, RAG architectures and deep learning models that turn complex data into practical, real-world solutions.",
    "I also do research: my work on AI-powered resume analysis and generative AI for education is published in IEEE Xplore."
  ],

  photo: "assets/images/profile-hd.jpg",   // used in dark theme (space background)
  photoLight: "assets/images/profile-hd-light.jpg",   // used in light theme (light background)
  location: "Pune, India",
  availabilityText: "Open to full-time roles",
  resume: "https://drive.google.com/drive/folders/1q_aacRn3ybwJ4my7s7biQSoecQqZLIDN?usp=sharing",
  email: "ombhutkar11@gmail.com",
  emailSubject: "Hello Om — from your portfolio",   // pre-filled subject when someone clicks your email
  contactTags: ["pune, in", "ist (utc+5:30)", "response: ~24–48h"],   // small pills on the Contact page

  // icon options: github, linkedin, mail, book, globe, twitter, instagram, youtube
  socials: [
    { name: "GitHub",   url: "https://github.com/ombhutkar",                         icon: "github" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/om-bhutkar-02b40425b",     icon: "linkedin" },
    { name: "Code360", url: "https://www.naukri.com/code360/profile/OmSB",          icon: "code360" },
    { name: "IEEE Author", url: "https://ieeexplore.ieee.org/author/225960397544670", icon: "book" },
    { name: "Email",    url: "mailto:ombhutkar11@gmail.com",                         icon: "mail" }
  ],

  about: {
    paragraphs: [
      "I'm Om Bhutkar, a Trainee AI/ML Engineer at <strong>Perscitus Solutions</strong>, Pune, where I build generative AI applications using LLMs and RAG.",
      "I'm a Computer Engineering graduate from MIT Academy of Engineering, Pune. Earlier, at <strong>Expleo Group</strong>, I built AI solutions for automotive manufacturing, and my research is published in <strong>IEEE Xplore</strong>. I love turning AI ideas into practical, production-ready systems."
    ]
  },

  // "source" counts items automatically (projects, certifications, publications, experience)
  // or use a fixed "value" instead.
  stats: [
    { source: "projects",       suffix: "+", label: "Projects built" },
    { source: "certifications",              label: "Professional certifications" },
    { source: "publications",                label: "IEEE research publications" }
  ],

  // icon options: briefcase, graduation, mapPin, sparkles, code, award, book
  highlights: [
    { icon: "briefcase",  label: "Currently", value: "Trainee AI/ML Engineer @ Perscitus Solutions" },
    { icon: "graduation", label: "Education",  value: "B.Tech Computer Engg · CGPA 8.57" },
    { icon: "mapPin",     label: "Based in",   value: "Pune, India" }
  ]
};

PORTFOLIO.settings = {
  projectsPerPage: 12  // projects shown before the "Show all" button appears
};
