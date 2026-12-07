/* ==========================================================================
   PROJECTS — add a new project by copying one { ... } block below,
   pasting it at the TOP of the list (newest first) and editing it.

   Fields:
     id          – unique short name, no spaces (e.g. "my-chatbot")
     title       – project name
     org         – optional company name, shown as a badge (company projects)
     summary     – 1–2 lines shown on the card
     description – longer text shown in the pop-up (optional)
     highlights  – bullet points shown in the pop-up (optional)
     category    – one or more ids from PORTFOLIO.projectCategories below
     tech        – list of technologies (first 4 show on the card)
     emoji       – big icon on the card when there is no image
     image       – optional screenshot, e.g. "assets/images/projects/raga.png"
     accent      – colour of the card glow (any CSS colour)
     period      – date text, e.g. "Jan – Apr 2025"
     status      – small badge, e.g. "Completed", "In progress" (optional)
     featured    – true shows a "Featured" badge
     links       – any of: live, github, paper, video (leave out if none)
     hidden      – true hides the project from the site but keeps it here
                   (delete the line, or set false, to show it again)
   ========================================================================== */
window.PORTFOLIO = window.PORTFOLIO || {};

// Filter buttons. Only categories that have at least one project are shown.
PORTFOLIO.projectCategories = [
  { id: "work",  label: "Company" },
  { id: "genai", label: "GenAI & LLMs" },
  { id: "ml",    label: "Machine Learning" },
  { id: "dl",    label: "Deep Learning" },
  { id: "nlp",   label: "NLP" },
  { id: "cv",    label: "Computer Vision" },
  { id: "data",  label: "Data" }
];

PORTFOLIO.projects = [
  /* ---------------- Company projects ---------------- */
  {
    id: "pfmea-risk-prediction",
    title: "PFMEA Automation & Risk Prediction",
    org: "Expleo Group",
    summary: "Intelligent PFMEA automation and AI-based risk prediction system for automotive manufacturing.",
    description: "An intelligent PFMEA (Process Failure Mode and Effects Analysis) automation and AI-based risk prediction system for automotive manufacturing, built with Python, Streamlit and the Groq API.",
    highlights: [
      "Automates PFMEA analysis for automotive manufacturing",
      "AI-based risk prediction",
      "Interactive app built with Streamlit",
      "LLM inference through the Groq API"
    ],
    category: ["work", "genai", "ml"],
    tech: ["Python", "Streamlit", "Groq API", "LLMs", "Generative AI"],
    emoji: "🏭",
    image: "assets/images/projects/pfmea-risk.svg",
    accent: "#f97316",
    period: "Jan – Jul 2026",
    status: "Completed",
    links: {}
  },
  {
    id: "predictive-rca",
    title: "Predictive Root Cause Analysis (RCA)",
    org: "Expleo Group",
    summary: "Predictive RCA system for manufacturing that uses machine learning and NLP to classify failure patterns.",
    description: "A predictive Root Cause Analysis (RCA) system for manufacturing that uses machine learning and NLP to classify failure patterns.",
    highlights: [
      "Predictive root cause analysis for manufacturing",
      "Machine learning + NLP to classify failure patterns"
    ],
    category: ["work", "ml", "nlp"],
    tech: ["Python", "Machine Learning", "NLP"],
    emoji: "🔍",
    image: "assets/images/projects/predictive-rca.svg",
    accent: "#3b82f6",
    period: "Jan – Jul 2026",
    status: "Completed",
    links: {}
  },
  {
    id: "genai-tech-docs",
    title: "GenAI Technical Documentation Platform",
    org: "Expleo Group",
    summary: "Generative AI-powered platform that automates technical documentation using LangChain and RAG.",
    description: "A Generative AI-powered technical documentation automation platform engineered with LangChain and RAG.",
    highlights: [
      "Automates technical documentation with Generative AI",
      "Retrieval-Augmented Generation (RAG) pipeline",
      "Built with LangChain"
    ],
    category: ["work", "genai"],
    tech: ["Generative AI", "LLMs", "LangChain", "RAG"],
    emoji: "📝",
    image: "assets/images/projects/genai-docs.svg",
    accent: "#8b5cf6",
    period: "Jan – Jul 2026",
    status: "Completed",
    links: {}
  },
  {
    id: "mtm-analysis",
    title: "MTM Analysis Platform",
    org: "Expleo Group",
    summary: "Methods-Time Measurement platform for motion detection and task-time analysis using OpenCV.",
    description: "An MTM (Methods-Time Measurement) analysis platform for motion detection and task-time analysis, built with OpenCV.",
    highlights: [
      "Motion detection with OpenCV",
      "Task-time analysis using Methods-Time Measurement (MTM)"
    ],
    category: ["work", "cv"],
    tech: ["Python", "OpenCV", "Computer Vision"],
    emoji: "⏱️",
    image: "assets/images/projects/mtm-analysis.svg",
    accent: "#2dd4bf",
    period: "Jan – Jul 2026",
    status: "Completed",
    links: {}
  },

  /* ---------------- Personal & academic projects ---------------- */
  {
    id: "market-sentiment",
    title: "Market Sentiment Analyzer",
    summary: "Fetches real-time news via News API, scores sentiment and overlays it against asset price movements on interactive dashboards.",
    description: "Fetches and processes real-time news data via News API and visualises sentiment-score trends on interactive dashboards, overlaying sentiment with asset price movements.",
    highlights: [
      "Real-time news data fetched and processed via News API",
      "Sentiment scoring on news headlines",
      "Sentiment trends overlaid on asset price movements",
      "Interactive dashboards with date-range and asset filters"
    ],
    category: ["nlp", "data"],
    tech: ["Python", "News API", "Sentiment Analysis", "Time Series", "Dashboarding"],
    emoji: "📈",
    image: "assets/images/projects/market-sentiment.svg",
    accent: "#3b82f6",
    period: "May – Jun 2025",
    status: "Completed",
    links: {
      github: "https://github.com/OmBhutkar"
    }
  },
  {
    id: "resumate-ai",
    title: "ResuMate AI — Resume Analyzer",
    summary: "AI resume analyzer that generates ATS compatibility scores across 10+ resume sections with ML-driven skill recommendations. IEEE published.",
    description: "An AI resume analyzer that uses TF-IDF, Naive Bayes and K-Means clustering to generate ATS compatibility scores, with dynamic scoring across 10+ resume sections and personalised, ML-driven skill recommendations. The research behind it is published in IEEE Xplore.",
    highlights: [
      "ATS compatibility scores using TF-IDF, Naive Bayes and K-Means",
      "Dynamic scoring across 10+ resume sections",
      "Personalised, ML-driven skill recommendations",
      "Admin analytics dashboard with K-Means clustering and Plotly",
      "Published as peer-reviewed research in IEEE Xplore"
    ],
    category: ["ml", "nlp"],
    tech: ["Python", "NLP", "Streamlit", "TF-IDF", "Naive Bayes", "K-Means", "Plotly"],
    emoji: "📄",
    image: "assets/images/projects/resumate-ai.svg",
    accent: "#8b5cf6",
    period: "Jun 2024 – Jun 2025",
    status: "Live",
    featured: true,
    links: {
      live: "https://resumate-ai.streamlit.app",
      paper: "https://ieeexplore.ieee.org/document/11440494"
    }
  },
  {
    id: "raga-prediction",
    title: "Automated Analysis of Indian Traditional Music (Ragas)",
    summary: "Flask-based raga classification system using CNN and LSTM to identify Indian classical music ragas from audio.",
    description: "A Flask-based raga classification system that uses CNN and LSTM models to identify Indian classical music ragas from audio, with real-time detection via spectrogram analysis and automated PDF reports.",
    highlights: [
      "CNN + LSTM models to identify ragas from audio",
      "Real-time raga detection via spectrogram analysis",
      "Confidence-weighted predictions",
      "Automated PDF reports with musical insights and pitch-contour visualisation"
    ],
    category: ["dl", "ml"],
    tech: ["Python", "Flask", "CNN", "LSTM", "TensorFlow", "Librosa"],
    emoji: "🎵",
    image: "assets/images/projects/raga-analysis.svg",
    accent: "#2dd4bf",
    period: "Jan – Apr 2025",
    status: "Completed",
    links: {}
  },
  {
    id: "law-chatbot",
    title: "Law ChatBot",
    summary: "AI chatbot that interprets legal questions with NLP and retrieves the relevant IPC sections for quick, reliable guidance.",
    description: "An AI chatbot for IPC (Indian Penal Code) section assistance. It uses NLP and keyword extraction to interpret user queries, retrieves relevant IPC sections based on query context and integrates dictionary APIs for accurate legal terminology.",
    highlights: [
      "NLP and keyword extraction to interpret user queries",
      "Retrieves relevant IPC sections based on query context",
      "Dictionary API integration for accurate legal terminology"
    ],
    category: ["nlp"],
    tech: ["Python", "NLP", "Keyword Extraction", "Intent Classification", "Dictionary APIs"],
    emoji: "⚖️",
    image: "assets/images/projects/law-chatbot.svg",
    accent: "#f59e0b",
    period: "Personal project",
    status: "Completed",
    links: {}
  },
  {
    id: "vaultmind",
    title: "VaultMind — Private Document Q&A Assistant",
    summary: "Offline, privacy-first assistant that lets users search their own documents and get answers with cited sources.",
    description: "A multi-user document vault with a chat assistant that runs fully offline. It pulls text from PDFs, Office files and scanned images, searches them with combined semantic and keyword search, and answers questions with a local LLM, citing the source for every answer.",
    highlights: [
      "Text extraction from PDFs, Office files and scanned images (OCR)",
      "Hybrid semantic + keyword search with result re-ranking",
      "Local LLM answers with source citations and a grounding check",
      "Quantized embedding model (INT8 ONNX) that loads about 9× faster",
      "Voice questions and per-user data isolation",
      "700+ automated tests"
    ],
    category: ["genai", "nlp"],
    tech: ["Python", "Flask", "OCR", "LangChain", "Vector DB", "Embeddings", "Local LLM", "ONNX", "Speech-to-Text", "Docker", "Pytest"],
    emoji: "🔐",
    image: "assets/images/projects/vaultmind.svg",
    accent: "#6366f1",
    period: "2025",
    status: "Completed",
    links: {}
  },
  {
    id: "finsage",
    title: "FinSage — A Wise Financial Advisor in Your Pocket",
    summary: "AI-powered digital banking app for transfers, bill payments, live currency exchange, investments and insurance, with a smart finance assistant.",
    description: "A full-featured digital banking and money-management app built with Streamlit, plus a companion C++ console version. Users can manage accounts, transfer money, pay bills, exchange currencies at live rates, track investments, buy insurance and book flights, while an AI assistant answers questions using their own balance and spending data.",
    highlights: [
      "PIN-protected transfers, bill payments and live exchange across 13 currencies",
      "AI finance assistant (Groq, Llama 3.3) that answers using the user's own spending data",
      "Stock and mutual fund portfolio with live prices and interactive Plotly charts",
      "Secure sign-up with hashed passwords and PINs, plus email OTP and password reset",
      "PDF/CSV statements, QR codes and graceful fallbacks when APIs are down",
      "Same banking logic also built as a C++11 console application"
    ],
    category: ["genai", "data"],
    tech: ["Python", "Streamlit", "C++", "Groq AI", "Pandas", "Plotly", "ReportLab", "SendGrid", "Alpha Vantage"],
    emoji: "💰",
    image: "assets/images/projects/finsage.svg",
    accent: "#10b981",
    period: "Personal project",
    status: "Completed",
    links: {}
  },
  {
    id: "vitalmind",
    title: "VitalMind — AI Home Healthcare Monitoring",
    summary: "AI platform that helps caregivers track patient vitals, spot health risks early with ML, and plan care with LLM-generated guidance.",
    description: "A home healthcare platform for caregivers that brings patient records, vital-sign monitoring and AI guidance into one place. It combines rule-based clinical risk scoring, machine learning for anomalies and trends, and an LLM for care plans and patient-specific questions. Built as a prototype decision-support tool, not a replacement for professional medical advice.",
    highlights: [
      "Weighted 0–100 risk score from vitals, with a live preview during data entry",
      "Isolation Forest anomaly detection and Linear Regression trend analysis",
      "Care plans, medication schedules and a care chatbot powered by Groq (Llama 3)",
      "bcrypt login with role-based access for five user types",
      "Interactive Plotly dashboards and exportable patient and analytics reports"
    ],
    category: ["ml", "genai", "data"],
    tech: ["Python", "Streamlit", "Scikit-learn", "Groq AI", "Llama 3", "Pandas", "NumPy", "Plotly", "bcrypt"],
    emoji: "🩺",
    image: "assets/images/projects/vitalmind.svg",
    accent: "#f43f5e",
    period: "Personal project",
    status: "Prototype",
    links: {}
  },
  {
    id: "edugen",
    title: "EduGen — Generative AI for Personalised Learning",
    summary: "Multi-model generative AI framework that automatically creates summaries, study notes, MCQs and STEM visuals. IEEE published.",
    description: "A multi-model generative AI framework for creating personalised educational resources on demand. It combines Transformers, GANs, VAEs and diffusion models to turn learning content into summaries, study notes, assessment questions and STEM visuals, supporting adaptive and accessible learning. The research is published in IEEE Xplore.",
    highlights: [
      "Transformer models (BERT, T5, GPT) for summaries, study notes and MCQs",
      "GANs, VAEs and diffusion models for STEM diagrams and visuals",
      "Multi-model architecture that picks the right generator for each resource type",
      "Personalised, adaptive content for more accessible learning",
      "Published as peer-reviewed research in IEEE Xplore (May 2026)"
    ],
    category: ["genai", "dl", "nlp"],
    tech: ["Python", "Transformers", "BERT", "T5", "GPT", "GANs", "VAE", "Diffusion Models"],
    emoji: "🎓",
    image: "assets/images/projects/edugen.svg",
    accent: "#3b82f6",
    period: "IEEE · May 2026",
    status: "Published",
    featured: true,
    links: {
      paper: "https://ieeexplore.ieee.org/document/11507192"
    }
  }
];
