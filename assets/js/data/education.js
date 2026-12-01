/* ==========================================================================
   EDUCATION, CERTIFICATIONS & AWARDS
   ========================================================================== */
window.PORTFOLIO = window.PORTFOLIO || {};

// Shown on the Experience page, in this order (oldest first).
// badge is optional, e.g. badge: "Distinction"
PORTFOLIO.education = [
  {
    period: "2020",
    title: "10th | SSC",
    institution: "Tarktirth Laxman Shastri Joshi Vidyalaya, Wai, Satara",
    scoreLabel: "Percentage",
    score: "91.00%"
  },
  {
    period: "2022",
    title: "12th | HSC",
    institution: "Disha Academy, Wai, Satara",
    scoreLabel: "Percentage",
    score: "82.67%"
  },
  {
    period: "2022 – 2026",
    title: "B.Tech. — Computer Engineering",
    institution: "MIT Academy of Engineering, Alandi, Pune",
    scoreLabel: "CGPA",
    score: "8.57 / 10"
  }
];

/* Certification logo options:
     logo: { text: "ORACLE", color: "#F80000" }      → text badge
     logo: { icon: "databricks", color: "FF3621" }   → Simple Icons logo
     logo: { src: "assets/images/my-logo.png" }       → your own image
   url is optional (makes the card clickable). */
PORTFOLIO.certifications = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    meta: "Score: 914/1000 · Cloud foundation expertise",
    logo: { text: "aws", color: "#FF9900" },
    url: "https://www.credly.com/badges/9bed072d-923d-435f-9fa9-ae01827d2585"
  },
  {
    title: "AWS re/Start Graduate",
    issuer: "Amazon Web Services",
    meta: "AWS training &amp; upskilling program",
    logo: { text: "aws", color: "#FF9900" },
    url: "https://www.credly.com/badges/0d4a8f49-0f30-4585-b07a-701871d59924/public_url"
  },
  {
    title: "OCI 2024 Generative AI Certified Professional",
    issuer: "Oracle",
    meta: "Aggregate 90/100 · AI/ML, data science, LLM expertise",
    logo: { text: "ORACLE", color: "#F80000" }
  },
  {
    title: "OCI 2025 Data Science Professional",
    issuer: "Oracle",
    meta: "Aggregate 90/100 · OCI-based ML workflows and deployment",
    logo: { text: "ORACLE", color: "#F80000" }
  },
  {
    title: "Oracle Certified Foundations Associate — Agentic AI",
    issuer: "Oracle",
    meta: "Agentic AI foundations",
    logo: { text: "ORACLE", color: "#F80000" }
  },
  {
    title: "Databricks Accredited Generative AI Fundamentals",
    issuer: "Databricks Academy",
    meta: "Issued Sep 1, 2024 · Expires Sep 1, 2026",
    logo: { icon: "databricks", color: "FF3621" }
  },
  {
    title: "Cisco AICTE Virtual Internship — Cybersecurity",
    issuer: "Cisco Networking Academy",
    meta: "May – Jul 2024 · Virtual internship completion",
    logo: { icon: "cisco", color: "1BA0D7" }
  },
  {
    title: "Silver Medal — Cloud Computing",
    issuer: "NPTEL",
    meta: "81% · Top performers nationwide",
    logo: { text: "NPTEL", color: "#0f4c81" }
  },
  {
    title: "Elite Certificate — Data Analytics with Python",
    issuer: "NPTEL",
    meta: "68% · Elite certificate holder",
    logo: { text: "NPTEL", color: "#0f4c81" }
  }
];

PORTFOLIO.awards = [
  { emoji: "🏆", title: "IIT (BHU) Hackathon Finalist", subtitle: "CTRL+SHIFT+INTELLIGENCE · Deep Learning track · 90/100" },
  { emoji: "🥈", title: "NPTEL Silver Medal",          subtitle: "Cloud Computing · Top performer nationwide" },
  { emoji: "📄", title: "2× IEEE Published",           subtitle: "ResuMate AI &amp; EduGen · IEEE Xplore 2026" }
];
